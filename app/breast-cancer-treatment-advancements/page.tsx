import type { Metadata, Viewport } from "next";
import type { SectionTone } from "@/content/types";
import { pages } from "@/content/pages";
import { advancements, hero, pageSlug, reviewedOn, toc, tocLabels } from "@/content/pages/breast-cancer-advancements";
import { structuredData, surgeon } from "@/content/pages/breast-cancer";
import { articlePageGraph } from "@/lib/jsonld";
import { breastImages } from "@/content/pages/breast-cancer.images";
import { cn } from "@/lib/utils";
import { pageMetadata, pageViewport } from "@/lib/seo";

import { AdvancementsHero } from "@/components/pages/breast-cancer-advancements/AdvancementsHero";
import { AdvancementSection } from "@/components/pages/breast-cancer-advancements/AdvancementSection";
import { advAnchors, advGrid, advRail } from "@/components/pages/breast-cancer-advancements/layout-styles";
import { PageToc } from "@/components/shared/page-toc/PageToc";
import { SubtypeExplorer } from "@/components/pages/breast-cancer-advancements/subtypes/SubtypeExplorer";
import { SubtypeTable } from "@/components/pages/breast-cancer-advancements/subtypes/SubtypeTable";
import { Locations } from "@/components/shared/Locations";
import { FinalCta } from "@/components/shared/FinalCta";
import { JsonLd } from "@/components/shared/JsonLd";
import { ExploreCards } from "@/components/pages/breast-cancer-advancements/ExploreCards";
import { ConsultBand } from "@/components/pages/breast-cancer-advancements/ConsultBand";

const page = pages[pageSlug];

// Live URL and SEO: content/pages/breast-cancer-advancements.ts → meta
export const metadata: Metadata = pageMetadata(page);

export function generateViewport(): Viewport {
  return pageViewport(page);
}

// The breast page's closing photo: the pages end the same way.
const finalImage = breastImages.joyFlowers;

// Tones: the hero is a tint, so the sections start on white and alternate; Locations takes the
// other tone after the last section.
const toneAt = (i: number): SectionTone => (i % 2 ? "alt" : "surface");

// The TOC: the seven sections, each advancement with its insight H3s.
const bodyOf = (id: string) => advancements.find((a) => a.id === id);
const tocTopics = toc.map(({ id, title, icon }) => ({
  id,
  title,
  icon,
  questions: (bodyOf(id)?.insights ?? []).map((i) => ({ id: i.id, question: i.title })),
}));

// One @graph: MedicalWebPage, Article (the H1 as headline), BreadcrumbList (the visible trail passes
// structuredData={false}), MedicalCondition and the clinic. No FAQPage: not a question-and-answer page.
const graph = articlePageGraph({
  meta: page.meta,
  breadcrumb: hero.breadcrumb,
  about: structuredData.pageAbout,
  headline: hero.h1,
  dateModified: page.lastModified,
  reviewedOn,
  physicianDescription: surgeon.bio,
});

// Header, footer and mobile action bar come from ./layout.tsx (SiteShell, breast theme).
export default function BreastCancerAdvancementsPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <AdvancementsHero /> {/* #hero  hero gradient */}
      {/* The TOC fills this wrapper: sticky bar under lg, sticky rail beside the sections from lg */}
      <div className={cn("relative", advAnchors)}>
        <PageToc topics={tocTopics} labels={tocLabels} gridClassName={advGrid} railClassName={advRail} />
        {toc.map((entry, i) => (
          <AdvancementSection key={entry.id} entry={entry} index={i} tone={toneAt(i)} body={bodyOf(entry.id)}>
            {entry.id === "by-subtype" ? (
              <>
                <SubtypeExplorer />
                <SubtypeTable />
              </>
            ) : null}
            {entry.id === "explore" ? <ExploreCards /> : null}
          </AdvancementSection>
        ))}
      </div>
      <ConsultBand /> {/* #consult  alt */}
      <Locations tone={toneAt(toc.length + 1)} />
      <FinalCta image={{ src: finalImage.src, focal: finalImage.focal }} />
    </>
  );
}
