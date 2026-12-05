import type { Metadata, Viewport } from "next";
import type { SectionTone } from "@/content/types";
import { pages } from "@/content/pages";
import { advancementsLink, hero, pageSlug, tocLabels, topics } from "@/content/pages/breast-cancer-faq";
import { breastImages } from "@/content/pages/breast-cancer.images";
import { structuredData } from "@/content/pages/breast-cancer";
import { cn } from "@/lib/utils";
import { faqAnswerText } from "@/lib/faq-text";
import { faqPageGraph } from "@/lib/jsonld";
import { pageMetadata, pageViewport } from "@/lib/seo";

import { JsonLd } from "@/components/shared/JsonLd";
import { FaqHero } from "@/components/pages/breast-cancer-faq/FaqHero";
import { PageToc } from "@/components/shared/page-toc/PageToc";
import { FaqSection } from "@/components/pages/breast-cancer-faq/FaqSection";
import { OncoxpertSection } from "@/components/pages/breast-cancer-faq/oncoxpert/OncoxpertSection";
import { SectionNextLink } from "@/components/pages/breast-cancer-faq/SectionNextLink";
import { faqAnchors, faqGrid, faqRail } from "@/components/pages/breast-cancer-faq/layout-styles";
import { Locations } from "@/components/shared/Locations";
import { FinalCta } from "@/components/shared/FinalCta";

const page = pages[pageSlug];

// Live URL and SEO: content/pages/breast-cancer-faq.ts → meta
export const metadata: Metadata = pageMetadata(page);

export function generateViewport(): Viewport {
  return pageViewport(page);
}

// The breast page's closing photo: the two pages end the same way.
const finalImage = breastImages.joyFlowers;

// Tones: the hero is a tint, so the sections start on white and alternate; Locations takes the
// other tone after the last section (so it still alternates when #oncoxpert is hidden).
const tones: readonly SectionTone[] = ["surface", "alt"];
const toneAt = (i: number): SectionTone => tones[i % 2] ?? "surface";
const locationsTone: SectionTone = toneAt(topics.length);

// The TOC: each topic's questions, then its other H3s (#oncoxpert's four blocks).
const tocTopics = topics.map(({ id, title, icon, questions, subheadings }) => ({
  id,
  title,
  icon,
  questions: [
    ...questions.map(({ id: qid, question }) => ({ id: qid, question })),
    ...(subheadings ?? []).map((s) => ({ id: s.id, question: s.title })),
  ],
}));

// One @graph: MedicalWebPage, FAQPage (all the questions; every answer renders in full), the
// BreadcrumbList (the visible trail passes structuredData={false}) and the clinic.
const graph = faqPageGraph({
  meta: page.meta,
  breadcrumb: hero.breadcrumb,
  about: structuredData.pageAbout,
  questions: topics.flatMap((t) => t.questions.map((q) => ({ question: q.question, answer: faqAnswerText(q) }))),
});

// Header, footer and mobile action bar come from ./layout.tsx (SiteShell, breast theme).
export default function BreastCancerFaqPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <FaqHero /> {/* #hero  hero gradient */}
      {/* The TOC fills this wrapper: sticky bar under lg, sticky rail beside the sections from lg */}
      <div className={cn("relative", faqAnchors)}>
        <PageToc topics={tocTopics} labels={tocLabels} gridClassName={faqGrid} railClassName={faqRail} />
        {topics.map((topic, i) => (
          <FaqSection key={topic.id} topic={topic} index={i} tone={toneAt(i)}>
            {topic.id === "oncoxpert" ? <OncoxpertSection /> : null}
            {topic.id === "treatment-options" ? <SectionNextLink link={advancementsLink} /> : null}
          </FaqSection>
        ))}
      </div>
      <Locations tone={locationsTone} />
      <FinalCta image={{ src: finalImage.src, focal: finalImage.focal }} />
    </>
  );
}
