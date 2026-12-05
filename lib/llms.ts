import type { CancerPageSeo } from "@/content/types";
import { pages } from "@/content/pages";
import { aboutSeo } from "@/content/pages/about-us.seo";
import { bookSeo } from "@/content/pages/book-appointment.seo";
import { colorectalSeo } from "@/content/pages/colorectal-cancer.seo";
import { endometrialSeo } from "@/content/pages/endometrial-cancer.seo";
import { lungSeo } from "@/content/pages/lung-cancer.seo";
import { ovarianSeo } from "@/content/pages/ovarian-cancer.seo";
import { thyroidSeo } from "@/content/pages/thyroid-cancer.seo";
import { urologySeo } from "@/content/pages/urology.seo";
import { stomachSeo } from "@/content/pages/stomach-cancer.seo";
import { approvals } from "@/content/shared/approvals";
import { organization as org } from "@/content/shared/organization";
import { site } from "@/content/site";
import { meta as faqMeta, topics as faqTopics } from "@/content/pages/breast-cancer-faq";
import { faqAnswerText } from "@/lib/faq-text";
import { richPlain } from "@/lib/rich-text";
import {
  advancements,
  hero as advancementsHero,
  meta as advancementsMeta,
} from "@/content/pages/breast-cancer-advancements";

/*
 * /llms.txt and /llms-full.txt (llmstxt.org): a plain-text summary of the practice for AI answer
 * engines, generated from the registry and the content files, so it never drifts from the pages.
 * SOURCE: NEW (the wording around the facts). PENDING DOCTOR: approve both files.
 * Quick answers and dated figures are included only once approved (content/shared/approvals.ts).
 */

const cancer: Partial<Record<keyof typeof pages, CancerPageSeo>> = {
  "colon-cancer-hospital-bangalore": colorectalSeo,
  "endometrial-cancer-hospital-bangalore": endometrialSeo,
  "lung-cancer-in-bangalore": lungSeo,
  "ovarian-cancer-hospital": ovarianSeo,
  "thyroid-cancer": thyroidSeo,
  urology: urologySeo,
  "stomach-cancer": stomachSeo,
};

// SOURCE: NEW (one line per page that has no .seo.ts file).
const purposes: Partial<Record<keyof typeof pages, string>> = {
  home: "The practice: services, robotic surgery, the doctor, outcomes, reviews, videos, FAQs and clinic locations.",
  "robotic-surgery":
    "Robotic cancer surgery with the da Vinci system: benefits, the cancers it treats, recovery and surgery numbers.",
  "breast-cancer-hospital-bangalore":
    "Breast cancer treatment: diagnosis, surgery options, outcomes, care financing, the surgeon and FAQs.",
  "breast-cancer-advancements":
    "The latest advancements in breast cancer treatment: antibody-drug conjugates, oral hormone therapies (SERDs), targeted pathway and CDK4/6 inhibitors, immunotherapy and cancer vaccines, ctDNA liquid biopsies and treatment de-escalation.",
  "breast-cancer-faq":
    "Breast cancer questions answered: causes, how it spreads, treatment options (chemotherapy, targeted and hormone therapy), treatment costs in Bangalore and care at OncoXpert.",
  "book-your-appoinment-page": bookSeo.purpose,
  "about-us": aboutSeo.purpose,
};

const purposeOf = (key: keyof typeof pages) => cancer[key]?.purpose ?? purposes[key] ?? "";

function header() {
  const { physician, clinic } = org;
  const a = clinic.address;
  return [
    `# ${clinic.name}`,
    "",
    `> ${clinic.alternateName}: the cancer surgery practice of ${physician.name}, a ${physician.summary.charAt(0).toLowerCase()}${physician.summary.slice(1)}, India. Robotic, laparoscopic and open cancer surgery, second opinions and follow-up.`,
    "",
    `- Doctor: ${physician.name}, ${physician.jobTitle} (${physician.qualifications}; trained at ${physician.training})`,
    `- Phone: ${site.contact.phoneDisplay}`,
    `- Email: ${site.contact.email}`,
    `- Main clinic: ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`,
    `- Clinics: ${site.locations.map((l) => `${l.name} (${l.area})`).join("; ")}`,
    `- Book an appointment: ${site.url}${site.appointmentCta.href}`,
    ...(clinic.sameAs.length ? [`- Profiles: ${clinic.sameAs.join(", ")}`] : []),
  ];
}

function pageLines() {
  return (Object.keys(pages) as (keyof typeof pages)[]).map((key) => {
    const p = pages[key];
    return `- [${p.meta.title}](${p.meta.canonical}): ${purposeOf(key)}`;
  });
}

/**
 * The breast cancer FAQ page's questions, each linked to its own anchor; with `answers`, each
 * followed by its whole answer (the same text as the page and its FAQPage). SOURCE: CLIENT.
 */
function faqLines(answers: boolean) {
  return [
    "",
    "## Breast cancer questions",
    "",
    `Page: ${faqMeta.canonical}`,
    ...faqTopics.flatMap((t) =>
      t.questions.flatMap((q) =>
        answers
          ? ["", `### ${q.question}`, "", `${faqMeta.canonical}#${q.id}`, "", faqAnswerText(q)]
          : [`- [${q.question}](${faqMeta.canonical}#${q.id})`],
      ),
    ),
  ];
}

/**
 * The advancements page's five sections, each linked to its anchor; with `full`, each followed by
 * its own text (lead and sub-points, exactly as the page shows them: SOURCE CLIENT), so nothing here
 * goes beyond what the page says. PENDING DOCTOR: clinical accuracy review, as for the page.
 */
function advancementLines(full: boolean) {
  const url = advancementsMeta.canonical;
  return [
    "",
    "## Latest advancements in breast cancer treatment",
    "",
    `Page: ${url}`,
    ...(full ? ["", advancementsHero.intro] : []),
    ...advancements.flatMap((a) =>
      full
        ? [
            "",
            `### ${a.title}`,
            "",
            `${url}#${a.id}`,
            ...(a.lead ? ["", richPlain(a.lead)] : []),
            ...a.insights.flatMap((i) => ["", `- ${i.title}: ${richPlain(i.text)}`]),
          ]
        : [`- [${a.title}](${url}#${a.id}): ${a.insights.map((i) => i.title).join("; ")}`],
    ),
  ];
}

/** /llms.txt: the practice, then one line per page, then the FAQ page's questions and the advancements. */
export function llmsTxt() {
  return [...header(), "", "## Pages", "", ...pageLines(), ...faqLines(false), ...advancementLines(false), ""].join(
    "\n",
  );
}

/**
 * /llms-full.txt: as llms.txt, plus each cancer page's condition facts (and, once approved, its
 * answers), the FAQ page's questions with their answers, and the advancements page's sections.
 */
export function llmsFullTxt() {
  const sections = (Object.keys(cancer) as (keyof typeof pages)[]).flatMap((key) => {
    const seo = cancer[key];
    if (!seo) return [];
    const c = seo.condition;
    const dated = approvals.citableStats ? seo.stats.filter((s) => s.date) : [];
    return [
      "",
      `## ${seo.name}`,
      "",
      `Page: ${pages[key].meta.canonical}`,
      ...(approvals.definitions ? ["", seo.definition] : []),
      "",
      ...(c.alternateName.length ? [`- Also called: ${c.alternateName.join(", ")}`] : []),
      ...(c.signOrSymptom.length ? [`- Signs and symptoms: ${c.signOrSymptom.join(", ")}`] : []),
      `- Treatments: ${c.possibleTreatment.join(", ")}`,
      ...dated.map((s) => `- ${s.sentence} (${s.source}, updated ${s.date})`),
      ...(approvals.quickAnswers ? seo.quickAnswers.flatMap((q) => ["", `### ${q.question}`, "", q.answer]) : []),
    ];
  });
  return [
    ...header(),
    "",
    "## Pages",
    "",
    ...pageLines(),
    ...sections,
    ...faqLines(true),
    ...advancementLines(true),
    "",
  ].join("\n");
}
