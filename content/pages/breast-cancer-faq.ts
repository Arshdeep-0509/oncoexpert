/**
 * Every word on /breast-cancer-faq/ (extends the FAQ on /breast-cancer-hospital-bangalore/).
 *
 * SOURCE tags (see docs/PROJECT.md):
 *   CLIENT   → text the client supplied for this page. Render exactly.
 *   EXISTING → copied from the live page. Render exactly.
 *   DOCTOR   → from Dr. Sunil's own document. Render exactly.
 *   NEW      → labels, alt text and aria labels we wrote. Pending the doctor's approval.
 *
 * Never paraphrase, shorten or "improve" CLIENT, EXISTING or DOCTOR text.
 * Counts (questions, topics) are computed from the data below, never typed in.
 *
 * STEP 1 of 5: meta, hero and the table of contents are filled; the five section bodies are
 * typed and intentionally EMPTY. Steps 2–5 fill them.
 */
import type { PageMeta, TocIcon } from "@/content/types";
import { breastOgImage } from "@/content/pages/breast-cancer.images";
import { outcomes, overview, planning, pricing, surgeon, surgery, whyTrust } from "@/content/pages/breast-cancer";
import { sumBy } from "@/lib/utils";
import { formatRupees } from "@/lib/format";
import { bookingHref } from "@/lib/booking";
import type { AppointmentService } from "@/content/site";

export const pageSlug = "breast-cancer-faq";

/** The <page> part of this page's data-cta labels (as lib/analytics.ts PAGE_KEYS). Not visible. */
export const analyticsPage = "breast-faq";

// SOURCE: NEW (page name in the booking form's hidden "page" field and analytics)
export const pageName = "Breast Cancer FAQs";

/* ------------------------------------------------------------------ */
/* Metadata                                                            */
/* ------------------------------------------------------------------ */

export const meta = {
  // SOURCE: CLIENT (render exactly)
  title: "Breast Cancer FAQs: Causes, Chemotherapy & Treatment | OncoXpert",
  // SOURCE: CLIENT (render exactly)
  description:
    "Find answers to common questions about breast cancer, including causes, chemotherapy, targeted therapy, hormone therapy, treatment options, cancer spread and treatment costs.",
  canonical: "https://oncoxpert.in/breast-cancer-faq/",
  ogImage: breastOgImage,
} as const satisfies PageMeta;

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** The five H2 sections, in page order. Each is also the section's anchor id. */
export type FaqTopicId = "understanding" | "treatment-options" | "hormone-therapy" | "costs" | "oncoxpert";

/** Icons of the topic chips and TOC entries (mapped in components/pages/breast-cancer-faq/topic-icons.ts). */
export type FaqTopicIcon = Extract<TocIcon, "ribbon" | "stethoscope" | "pill" | "indian-rupee" | "hospital">;

/**
 * One block of an answer:
 * - a string: a paragraph;
 * - `list`: bullets (`linked`: each bullet is paired, by index, with a node of that diagram);
 * - `note`: a paragraph set under the diagram instead of the text column (`kind` says where, when a
 *   diagram has more than one);
 * - `prices`: the price lines, rendered by the cost explorer (computed, never typed);
 * - `steps`: numbered steps (title + body) that the diagram renders as its <ol>.
 */
export type FaqAnswerBlock =
  | string
  | { list: readonly string[]; linked?: "risk-factors" }
  | { note: string; kind?: "disclaimer" | "closing" }
  | { prices: readonly string[] }
  | { steps: readonly { title: string; body: string }[] };

/** The animated diagram beside an answer (components/pages/breast-cancer-faq/diagrams.tsx). */
export type FaqDiagram =
  | "risk-orbit"
  | "spread-map"
  | "early-detection"
  | "therapy-wheel"
  | "chemo-timing"
  | "chemo-comfort"
  | "targeted-lock"
  | "combination-puzzle"
  | "treatment-journey"
  | "hormone-compare"
  | "estrogen-factors"
  | "cost-explorer";

/** One H3 question. `id` is its anchor (deep link: /breast-cancer-faq/#<id>). */
export type FaqQuestion = {
  id: string;
  question: string;
  answer: readonly FaqAnswerBlock[];
  diagram?: FaqDiagram;
  /** "wide": the diagram goes under the text across the whole reading column (default: beside it from xl). */
  layout?: "wide";
};

/** One H2 section's body. Steps 2–5 fill `questions`. */
export type FaqSectionBody = {
  questions: readonly FaqQuestion[];
  /** Other H3s of the section (not questions): listed in the TOC, not counted, not in the FAQPage. */
  subheadings?: readonly { id: string; title: string }[];
};

export type FaqTocEntry = {
  id: FaqTopicId;
  /** The H2. */
  title: string;
  /** Short label for the hero's topic chip. */
  chip: string;
  icon: FaqTopicIcon;
};

export type FaqHeroContent = {
  /** The whole H1. */
  h1: string;
  /** The part of `h1` set in the italic rose gradient. Must occur in `h1` exactly. */
  emphasis: string;
  intro: string;
  breadcrumb: readonly { label: string; href: string }[];
  /** "{questions} questions answered · {topics} topics": the counts come from the data. */
  stats: { question: string; questions: string; topic: string; topics: string; separator: string };
  a11y: { breadcrumb: string; chips: string; pause: string; play: string };
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  // SOURCE: CLIENT (render exactly)
  h1: "Breast Cancer: Causes, Symptoms, Treatment Options & Frequently Asked Questions",
  // SOURCE: CLIENT (render exactly; the emphasised part of the H1 above, not new text)
  emphasis: "Frequently Asked Questions",
  // SOURCE: NEW. PENDING DOCTOR: approve. (The client asked for "a short introduction explaining that
  // the page answers common questions about breast cancer, its causes, treatment options and recovery.")
  intro:
    "Clear, doctor-reviewed answers to the questions patients and families ask us most often about breast cancer: why it occurs, how it can spread, the treatment options available, what treatment and recovery look like, and what it costs in Bangalore.",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Visible breadcrumb; the last item is this page.)
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Breast Cancer", href: "/breast-cancer-hospital-bangalore/" },
    { label: "Breast Cancer FAQs", href: "/breast-cancer-faq/" },
  ],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Words around the computed counts.)
  stats: {
    question: "question answered",
    questions: "questions answered",
    topic: "topic",
    topics: "topics",
    separator: "·",
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (Screen-reader / control labels)
  a11y: {
    breadcrumb: "Breadcrumb",
    chips: "Jump to a topic",
    pause: "Pause animation",
    play: "Play animation",
  },
} as const satisfies FaqHeroContent;

/* ------------------------------------------------------------------ */
/* Table of contents: the five H2 sections, in page order              */
/* ------------------------------------------------------------------ */

export const toc = [
  {
    id: "understanding",
    // SOURCE: CLIENT (render exactly)
    title: "Understanding Breast Cancer",
    // SOURCE: NEW. PENDING DOCTOR: approve. (Chip label)
    chip: "Understanding",
    icon: "ribbon",
  },
  {
    id: "treatment-options",
    // SOURCE: CLIENT (render exactly)
    title: "Breast Cancer Treatment Options",
    // SOURCE: NEW. PENDING DOCTOR: approve. (Chip label)
    chip: "Treatment options",
    icon: "stethoscope",
  },
  {
    id: "hormone-therapy",
    // SOURCE: CLIENT (render exactly)
    title: "Hormone Therapy and Breast Cancer Risk",
    // SOURCE: NEW. PENDING DOCTOR: approve. (Chip label)
    chip: "Hormone therapy",
    icon: "pill",
  },
  {
    id: "costs",
    // SOURCE: CLIENT (render exactly)
    title: "Breast Cancer Treatment Costs",
    // SOURCE: NEW. PENDING DOCTOR: approve. (Chip label)
    chip: "Costs",
    icon: "indian-rupee",
  },
  {
    id: "oncoxpert",
    // SOURCE: CLIENT (render exactly)
    title: "Breast Cancer Treatment at OncoXpert, Bangalore",
    // SOURCE: NEW. PENDING DOCTOR: approve. (Chip label)
    chip: "At OncoXpert",
    icon: "hospital",
  },
] as const satisfies readonly FaqTocEntry[];

// SOURCE: NEW. PENDING DOCTOR: approve. (Table of contents labels)
export const tocLabels = {
  title: "On this page",
  nav: "Questions on this page",
  open: "Open the list of questions",
  close: "Close",
  /** Before the reader reaches the first section. */
  start: "Choose a topic",
} as const;

// SOURCE: NEW. PENDING DOCTOR: approve. (The link and copy buttons beside every H3)
export const headingLinkLabels = {
  link: "Link to this question",
  copy: "Copy link to this question",
  copied: "Link copied",
} as const;

/* ------------------------------------------------------------------ */
/* Section bodies (EMPTY: steps 2–5 fill them)                         */
/* ------------------------------------------------------------------ */

/* 1 · #understanding ------------------------------------------------- */

// SOURCE: CLIENT (render exactly). The last sentence of Q2, kept once and reused by its diagram's
// reassurance card, so the two can never differ.
const spreadOutcome =
  "Early diagnosis and appropriate treatment can help reduce the risk of recurrence and improve outcomes.";

export const understanding = {
  questions: [
    {
      id: "why-does-breast-cancer-occur",
      // SOURCE: CLIENT (render exactly)
      question: "Why Does Breast Cancer Occur?",
      // SOURCE: CLIENT (render exactly). The last paragraph is set in the diagram's footnote card.
      answer: [
        "Breast cancer develops when abnormal changes in breast cells cause them to grow and multiply uncontrollably.",
        "There is no single cause of breast cancer. Several factors may increase the risk, including:",
        {
          list: [
            "Increasing age.",
            "Family history of breast or ovarian cancer.",
            "Inherited genetic mutations such as BRCA1 and BRCA2.",
            "Certain hormonal and reproductive factors.",
            "Previous exposure to radiation.",
            "Obesity, alcohol consumption and certain lifestyle factors.",
          ],
          linked: "risk-factors",
        },
        {
          note: "However, some people develop breast cancer without any identifiable risk factors. Having a risk factor does not necessarily mean someone will develop breast cancer.",
        },
      ],
      diagram: "risk-orbit",
    },
    {
      id: "will-breast-cancer-spread",
      // SOURCE: CLIENT (render exactly)
      question: "Will Breast Cancer Spread to Other Parts of the Body?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Yes. Breast cancer can spread beyond the breast to nearby lymph nodes and other organs through the blood or lymphatic system. This process is known as metastasis.",
        "Common sites of distant spread include the bones, lungs, liver and brain.",
        `The risk of spread depends on factors such as cancer stage, tumour biology and disease progression. ${spreadOutcome}`,
      ],
      diagram: "spread-map",
    },
    {
      id: "why-early-detection-matters",
      // SOURCE: CLIENT (render exactly)
      question: "Why Is Breast Cancer Awareness and Early Detection Important?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Breast cancer awareness and early detection are important because identifying breast cancer at an earlier stage can improve treatment options and outcomes.",
        "Being aware of changes such as a breast lump, nipple discharge, changes in breast shape or skin dimpling can help people seek medical attention promptly.",
        "Regular screening based on age and individual risk, along with timely medical evaluation of unusual symptoms, plays an important role in breast health.",
      ],
      diagram: "early-detection",
    },
  ],
} as const satisfies FaqSectionBody;

/** Icons of the risk-factor nodes (mapped in understanding/risk-icons.ts). */
export type RiskFactorIcon = "hourglass" | "users" | "dna" | "activity" | "radiation" | "wine";

/** Q1's diagram. `factors` pair, by index, with the bullets of the linked list. */
export const riskOrbit = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels under the four stages of the cell strip)
  stages: ["Normal cell", "Divides", "Divides again", "Grows uncontrollably"],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Short node labels, one per CLIENT bullet, same order)
  factors: [
    { key: "age", label: "Age", icon: "hourglass" },
    { key: "family", label: "Family history", icon: "users" },
    { key: "brca", label: "BRCA1 / BRCA2", icon: "dna" },
    { key: "hormonal", label: "Hormonal factors", icon: "activity" },
    { key: "radiation", label: "Radiation", icon: "radiation" },
    { key: "lifestyle", label: "Lifestyle", icon: "wine" },
  ],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Badge on the footnote card)
  badge: "no single cause",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Screen-reader labels and the strip's text alternative)
  a11y: {
    strip: "How breast cancer starts",
    stripSteps: [
      "A normal breast cell divides into two cells.",
      "They divide again, into four.",
      "Abnormal changes make the cells grow and multiply uncontrollably.",
    ],
    factors: "Risk factors. Select one to highlight it in the list.",
  },
} as const satisfies {
  stages: readonly string[];
  factors: readonly { key: string; label: string; icon: RiskFactorIcon }[];
  badge: string;
  a11y: { strip: string; stripSteps: readonly string[]; factors: string };
};

/** Organs of the spread map, in the order they light up. */
export type SpreadOrgan = "bones" | "lungs" | "liver" | "brain";

/** Q2's diagram. */
export const spreadMap = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Map labels, taken from the CLIENT answer)
  origin: "Breast",
  nodes: "Lymph nodes",
  routes: { blood: "Blood", lymph: "Lymphatic system" },
  organs: [
    { key: "bones", label: "Bones" },
    { key: "lungs", label: "Lungs" },
    { key: "liver", label: "Liver" },
    { key: "brain", label: "Brain" },
  ],
  term: "Metastasis",
  factors: ["Cancer stage", "Tumour biology", "Disease progression"],
  // SOURCE: CLIENT (render exactly; the same constant as the answer's last sentence)
  reassurance: spreadOutcome,
  // SOURCE: NEW. PENDING DOCTOR: approve. (Text alternative: the route as an ordered list)
  a11y: {
    title: "How breast cancer can spread",
    steps: [
      "From the breast",
      "to the nearby lymph nodes under the arm,",
      "then through the blood or the lymphatic system",
      "to distant organs: the bones, lungs, liver and brain.",
    ],
    factors: "The risk of spread depends on",
  },
} as const satisfies {
  origin: string;
  nodes: string;
  routes: { blood: string; lymph: string };
  organs: readonly { key: SpreadOrgan; label: string }[];
  term: string;
  factors: readonly string[];
  reassurance: string;
  a11y: { title: string; steps: readonly string[]; factors: string };
};

/** Line icons of the four sign cards (drawn in understanding/SignIcon.tsx). */
export type SignIcon = "lump" | "discharge" | "shape" | "dimpling";

/** Q3's diagram. */
export const earlyDetection = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels taken from the CLIENT sentence)
  signsTitle: "Signs to watch",
  signs: [
    { key: "lump", label: "Breast lump" },
    { key: "discharge", label: "Nipple discharge" },
    { key: "shape", label: "Change in breast shape" },
    { key: "dimpling", label: "Skin dimpling" },
  ],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels taken from the CLIENT sentence)
  timeline: {
    meter: "Treatment options",
    early: "Earlier stage",
    late: "Later stage",
    caption: "Earlier stage → more treatment options, better outcomes",
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels taken from the CLIENT text)
  flowTitle: "What to do",
  flow: ["Notice a change", "Seek medical attention promptly", "Regular screening by age and risk"],
  // SOURCE: NEW. PENDING DOCTOR: approve.
  cta: { label: "Book a breast check", cta: "breast-faq:early-detection:book" },
} as const satisfies {
  signsTitle: string;
  signs: readonly { key: SignIcon; label: string }[];
  timeline: { meter: string; early: string; late: string; caption: string };
  flowTitle: string;
  flow: readonly string[];
  cta: { label: string; cta: string };
};

/* 2 · #treatment-options --------------------------------------------- */

export const treatmentOptions = {
  questions: [
    {
      id: "types-of-breast-cancer-therapy",
      // SOURCE: CLIENT (render exactly)
      question: "What Are the Different Types of Breast Cancer Therapy?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Breast cancer therapy includes several treatment options, such as breast cancer surgery, chemotherapy, radiation therapy, hormone therapy, targeted therapy and immunotherapy.",
        "The recommended treatment depends on the cancer stage, tumour size, lymph node involvement, hormone receptor status (ER/PR), HER2 status and the patient's overall health.",
        "Some patients may require a combination of treatments, while others may need only selected therapies. At OncoXpert, treatment planning is based on individual diagnosis and clinical evaluation.",
      ],
      diagram: "therapy-wheel",
    },
    {
      id: "what-is-breast-cancer-chemotherapy",
      // SOURCE: CLIENT (render exactly)
      question: "What Is Breast Cancer Chemotherapy?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Breast cancer chemotherapy is a medical treatment that uses anti-cancer medicines to destroy cancer cells or stop them from growing and dividing.",
        "It may be recommended before surgery to shrink a tumour, after surgery to reduce the risk of cancer recurrence, or in advanced breast cancer to control disease progression.",
        "Chemotherapy can be administered through an intravenous infusion or oral medication, depending on the prescribed treatment protocol.",
      ],
      diagram: "chemo-timing",
      layout: "wide",
    },
    {
      id: "is-chemotherapy-painful",
      // SOURCE: CLIENT (render exactly)
      question: "Is Breast Cancer Chemotherapy Painful?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Breast cancer chemotherapy is generally not painful during administration, although some patients may experience discomfort when an IV line or injection is inserted.",
        "However, chemotherapy can cause side effects such as fatigue, nausea, hair loss, mouth sores and changes in appetite. The intensity of these side effects varies depending on the medicines used and the patient's response.",
        "Doctors can recommend supportive medications and care strategies to help manage these effects throughout treatment.",
      ],
      diagram: "chemo-comfort",
      layout: "wide",
    },
    {
      id: "what-is-targeted-therapy",
      // SOURCE: CLIENT (render exactly)
      question: "What Is Targeted Therapy for Breast Cancer?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Targeted therapy is a type of cancer treatment that identifies and attacks specific proteins or molecular changes responsible for cancer cell growth.",
        "For example, patients with HER2-positive breast cancer may benefit from medicines such as trastuzumab. Other targeted medicines may be recommended for selected patients based on hormone receptor status or genetic testing.",
        "Before recommending targeted therapy, doctors evaluate tumour biomarkers and other diagnostic findings to determine whether the patient is likely to benefit.",
      ],
      diagram: "targeted-lock",
    },
    {
      id: "chemotherapy-alone",
      // SOURCE: CLIENT (render exactly)
      question: "Can Breast Cancer Be Cured With Chemotherapy Alone?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Chemotherapy alone is not sufficient to cure every type or stage of breast cancer.",
        "For many patients with early-stage breast cancer, surgery plays an important role in treatment. Depending on the cancer type and stage, chemotherapy may be recommended before or after surgery, alongside radiation, hormone therapy or targeted therapy.",
        "In certain advanced or metastatic cases, systemic treatments may be used to control the disease and manage symptoms.",
        "The possibility of cure depends on several factors, including cancer stage, tumour biology and response to treatment.",
      ],
      diagram: "combination-puzzle",
    },
    {
      id: "what-treatment-looks-like",
      // SOURCE: CLIENT (render exactly)
      question: "What Does Breast Cancer Treatment Look Like?",
      // SOURCE: CLIENT (render exactly). The steps are the journey diagram's <ol>; the last paragraph is
      // its closing callout.
      answer: [
        "Breast cancer treatment usually follows a personalized treatment plan based on the diagnosis and stage of the disease.",
        "A typical treatment journey may involve:",
        {
          steps: [
            { title: "Diagnosis", body: "Clinical examination, mammogram, ultrasound and biopsy." },
            { title: "Cancer profiling", body: "Evaluation of tumour grade and ER, PR and HER2 receptor status." },
            {
              title: "Treatment planning",
              body: "Deciding whether surgery, chemotherapy or other treatments should be given first.",
            },
            {
              title: "Treatment",
              body: "Surgery, chemotherapy, radiation therapy, hormone therapy or targeted therapy, depending on individual requirements.",
            },
            { title: "Follow-up", body: "Regular consultations, monitoring and recovery support." },
          ],
        },
        {
          note: "Not every patient requires all these treatments. The treatment sequence is decided by the oncology team.",
        },
      ],
      diagram: "treatment-journey",
      layout: "wide",
    },
  ],
} as const satisfies FaqSectionBody;

/** The six therapies of the wheel (icons: treatment/therapy-icons.ts). */
export type TherapyKey = "surgery" | "chemotherapy" | "radiation" | "hormone" | "targeted" | "immunotherapy";

/** Q4's diagram. */
export const therapyWheel = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Names from the CLIENT answer; the one-line descriptions
  // are ours, the chemotherapy and targeted lines condensed from the CLIENT answers below.)
  therapies: [
    { key: "surgery", label: "Surgery", body: "Removes the tumour, and sometimes nearby lymph nodes." },
    {
      key: "chemotherapy",
      label: "Chemotherapy",
      body: "Anti-cancer medicines that destroy cancer cells or stop them growing.",
      href: "#what-is-breast-cancer-chemotherapy",
    },
    {
      key: "radiation",
      label: "Radiation therapy",
      body: "Focused high-energy rays that destroy cancer cells left in the treated area.",
    },
    {
      key: "hormone",
      label: "Hormone therapy",
      body: "Blocks the hormones that ER/PR-positive breast cancers use to grow.",
      href: "#hormone-therapy",
    },
    {
      key: "targeted",
      label: "Targeted therapy",
      body: "Attacks specific proteins or molecular changes, such as HER2, that drive growth.",
      href: "#what-is-targeted-therapy",
    },
    {
      key: "immunotherapy",
      label: "Immunotherapy",
      body: "Helps the body's immune system recognise and attack cancer cells.",
    },
  ],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Factor tags, from the CLIENT answer)
  factors: ["Cancer stage", "Tumour size", "Lymph nodes", "ER/PR status", "HER2 status", "Overall health"],
  // SOURCE: NEW. PENDING DOCTOR: approve.
  center: "Your plan",
  hint: "Select a therapy to see what it does.",
  more: "Read more",
  // SOURCE: NEW. PENDING DOCTOR: approve. (The toggle for paragraph 3; the combination shown is an example)
  modes: {
    label: "Combination or selected",
    combination: { label: "Combination", lit: ["surgery", "chemotherapy", "radiation", "hormone"] },
    selected: { label: "Selected only", lit: ["surgery"] },
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (Screen-reader labels)
  a11y: { therapies: "Therapies", factors: "What decides the plan" },
} as const satisfies {
  therapies: readonly { key: TherapyKey; label: string; body: string; href?: string }[];
  factors: readonly string[];
  center: string;
  hint: string;
  more: string;
  modes: {
    label: string;
    combination: { label: string; lit: readonly TherapyKey[] };
    selected: { label: string; lit: readonly TherapyKey[] };
  };
  a11y: { therapies: string; factors: string };
};

/** Q5's diagram. */
export const chemoTiming = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels from the CLIENT answer)
  title: "When chemotherapy is used",
  surgery: "Surgery",
  markers: [
    { key: "before", title: "Before surgery", body: "shrink a tumour" },
    { key: "after", title: "After surgery", body: "reduce recurrence risk" },
    { key: "advanced", title: "Advanced cancer", body: "control progression" },
  ],
  routesTitle: "How it is given",
  routes: [
    { key: "iv", label: "Intravenous infusion" },
    { key: "oral", label: "Oral medication" },
  ],
} as const satisfies {
  title: string;
  surgery: string;
  markers: readonly { key: "before" | "after" | "advanced"; title: string; body: string }[];
  routesTitle: string;
  routes: readonly { key: "iv" | "oral"; label: string }[];
};

/** Q6's diagram. */
export const chemoComfort = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels from the CLIENT answer)
  during: {
    title: "During administration",
    meter: "Discomfort",
    low: "Low",
    high: "High",
    note: "brief discomfort at IV/injection",
  },
  after: {
    title: "Possible side effects",
    effects: ["Fatigue", "Nausea", "Hair loss", "Mouth sores", "Appetite changes"],
    intensity: "Intensity",
    varies: "varies by medicine and response",
  },
  support: "Supportive medications & care strategies",
} as const;

/** Q7's diagram. */
export const targetedLock = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels from the CLIENT answer)
  medicine: "Trastuzumab",
  cancerCell: "Cancer cell",
  receptor: "HER2 receptor",
  healthy: "Healthy cell",
  signal: "Growth signal",
  steps: ["Test biomarkers", "Find the target (e.g. HER2)", "Medicine binds the target"],
  otherRoutes: "Other routes: hormone receptor status · genetic testing",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Text alternative for the drawing)
  a11y: [
    "A cancer cell carries HER2 receptors on its surface, which send it growth signals.",
    "The medicine trastuzumab travels to the cell and binds to a HER2 receptor.",
    "The growth signal fades, while nearby healthy cells without the target are left untouched.",
  ],
} as const;

/** Q8's diagram. */
export type PuzzleMode = "early" | "advanced";
export const combinationPuzzle = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels from the CLIENT answer)
  label: "Treatment by stage",
  tabs: [
    { key: "early", label: "Early stage" },
    { key: "advanced", label: "Advanced or metastatic" },
  ],
  center: "Surgery",
  pieces: ["Chemotherapy (before/after)", "Radiation", "Hormone therapy", "Targeted therapy"],
  systemic: { title: "Systemic treatments", body: "control disease, manage symptoms" },
  factors: ["Cancer stage", "Tumour biology", "Response to treatment"],
  factorsLabel: "The possibility of cure depends on",
} as const satisfies {
  label: string;
  tabs: readonly { key: PuzzleMode; label: string }[];
  center: string;
  pieces: readonly string[];
  systemic: { title: string; body: string };
  factors: readonly string[];
  factorsLabel: string;
};

/** Q9's diagram: the icons of the five CLIENT steps (same order). */
export type JourneyIcon = "stethoscope" | "microscope" | "clipboard-list" | "heart-pulse" | "calendar-check";
export const treatmentJourney = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  label: "A typical treatment journey",
  icons: ["stethoscope", "microscope", "clipboard-list", "heart-pulse", "calendar-check"],
} as const satisfies { label: string; icons: readonly JourneyIcon[] };

/* 3 · #hormone-therapy ----------------------------------------------- */

export const hormoneTherapy = {
  questions: [
    {
      id: "can-hormone-therapy-cause-breast-cancer",
      // SOURCE: CLIENT (render exactly)
      question: "Can Hormone Therapy Cause Breast Cancer?",
      // SOURCE: CLIENT (render exactly). The last paragraph is the diagram's doctor-consult footer.
      answer: [
        "It is important to distinguish between hormone replacement therapy and hormone therapy used to treat breast cancer.",
        "Menopausal hormone replacement therapy, particularly combined estrogen and progestogen therapy, may increase breast cancer risk depending on the type and duration of use.",
        "On the other hand, hormone therapy used in breast cancer treatment, such as tamoxifen or aromatase inhibitors, is designed to block hormonal effects or reduce hormone production to control hormone-sensitive cancer.",
        { note: "Patients should discuss their individual risks and benefits with their treating doctor." },
      ],
      diagram: "hormone-compare",
      layout: "wide",
    },
    {
      id: "does-estrogen-therapy-increase-risk",
      // SOURCE: CLIENT (render exactly)
      question: "Does Estrogen Therapy Increase the Risk of Breast Cancer?",
      // SOURCE: CLIENT (render exactly)
      answer: [
        "Systemic estrogen therapy used during menopause may influence breast cancer risk. The risk varies depending on whether estrogen is used alone or combined with progestogen, the duration of treatment and individual medical history.",
        "Estrogen-only therapy and combined hormone therapy do not have identical risk profiles. Patients considering menopausal hormone therapy should discuss their personal breast cancer risk with a qualified healthcare professional.",
      ],
      diagram: "estrogen-factors",
    },
  ],
} as const satisfies FaqSectionBody;

/** Q10's diagram. */
export const hormoneCompare = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels from the CLIENT answer)
  vs: "vs",
  hrt: {
    title: "Hormone replacement therapy (menopause)",
    hormones: ["Estrogen", "Progestogen"],
    risk: "May increase breast cancer risk",
    tags: ["Type of therapy", "Duration of use"],
  },
  treatment: {
    title: "Hormone therapy for breast cancer",
    medicines: [
      { key: "tamoxifen", label: "Tamoxifen", body: "blocks hormonal effects" },
      { key: "aromatase", label: "Aromatase inhibitors", body: "reduce hormone production" },
    ],
    tag: "Controls hormone-sensitive cancer",
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (The hidden comparison table, worded from the CLIENT answer)
  table: {
    caption: "Hormone replacement therapy compared with hormone therapy for breast cancer",
    corner: "Compared on",
    rows: [
      {
        label: "What it is",
        hrt: "Menopausal hormone replacement therapy, particularly combined estrogen and progestogen therapy",
        treatment: "Breast cancer treatment such as tamoxifen or aromatase inhibitors",
      },
      {
        label: "Effect on breast cancer",
        hrt: "May increase breast cancer risk, depending on the type and duration of use",
        treatment: "Blocks hormonal effects or reduces hormone production to control hormone-sensitive cancer",
      },
    ],
  },
} as const satisfies {
  vs: string;
  hrt: { title: string; hormones: readonly [string, string]; risk: string; tags: readonly string[] };
  treatment: {
    title: string;
    medicines: readonly { key: "tamoxifen" | "aromatase"; label: string; body: string }[];
    tag: string;
  };
  table: {
    caption: string;
    corner: string;
    rows: readonly { label: string; hrt: string; treatment: string }[];
  };
};

/** Q11's diagram. Deliberately no numbers: the CLIENT text gives none. */
export const estrogenFactors = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels from the CLIENT answer)
  dialsTitle: "What changes the risk",
  dials: ["Estrogen alone or with progestogen", "Duration of treatment", "Individual medical history"],
  profiles: ["Estrogen-only therapy", "Combined hormone therapy"],
  caption: "Not identical risk profiles",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Screen readers: the wave shapes carry no data)
  illustrative: "The two shapes are illustrative only and show no figures.",
  // SOURCE: NEW. PENDING DOCTOR: approve.
  cta: { label: "Discuss your personal risk", cta: "breast-faq:hormone:book" },
} as const;

/* 4 · #costs --------------------------------------------------------- */

/**
 * This page's names for the breast page's price cards (CLIENT). A Record over every card name, so
 * a card added to `pricing.cards` without a name here fails the type check.
 */
type PriceCardName = (typeof pricing.cards)[number]["name"];
// SOURCE: CLIENT (render exactly)
const priceNames = {
  SURGERY: "Breast cancer surgery",
  CHEMOTHERAPY: "Chemotherapy",
  RADIATION: "Radiation therapy",
  IMMUNOTHERAPY: "Immunotherapy",
} as const satisfies Record<PriceCardName, string>;

/**
 * The four indicative prices, from the breast page's cards (amounts and units are the client's,
 * never retyped). `unit` is the doctor's unit set, which is what the client sent for this page.
 */
export const costCards = pricing.cards.map((c) => ({
  key: c.name,
  name: priceNames[c.name],
  amount: c.amount,
  unit: c.unit,
  price: `${formatRupees(c.amount)} ${c.unit}`,
}));

export const costs = {
  questions: [
    {
      id: "treatment-cost-bangalore",
      // SOURCE: CLIENT (render exactly)
      question: "Is Breast Cancer Treatment Expensive in Bangalore?",
      // SOURCE: CLIENT (render exactly). The price lines are computed from content/pages/breast-cancer.ts;
      // the disclaimer and the closing paragraph are set by the cost explorer.
      answer: [
        "The cost of breast cancer treatment in Bangalore depends on the cancer stage, type of surgery, medicines, number of chemotherapy cycles, radiation requirements, hospital facilities and other medical needs.",
        "At OncoXpert, indicative treatment costs currently include:",
        { prices: costCards.map((c) => `${c.name}: ${c.price}`) },
        {
          note: "These are indicative starting prices displayed by OncoXpert and are not guaranteed complete treatment costs. Targeted therapy, additional investigations, hospital charges and other requirements may affect the final estimate.",
          kind: "disclaimer",
        },
        {
          note: "Patients can request a personalized treatment estimate and discuss available insurance assistance and treatment options with the team.",
          kind: "closing",
        },
      ],
      diagram: "cost-explorer",
      layout: "wide",
    },
  ],
} as const satisfies FaqSectionBody;

/** Q12's design. */
export const costExplorer = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Factor chips from the CLIENT answer)
  factorsTitle: "What shapes your cost",
  factors: [
    "Cancer stage",
    "Type of surgery",
    "Medicines",
    "Chemotherapy cycles",
    "Radiation requirements",
    "Hospital facilities",
    "Other medical needs",
  ],
  pricesTitle: "Indicative starting prices",
  // SOURCE: NEW. PENDING DOCTOR: approve. (CTA labels)
  estimate: {
    label: "Request a personalized estimate",
    service: "Consultation",
    note: "Customized package",
    cta: "breast-faq:costs:estimate",
  },
  booking: {
    label: "Go to the booking page",
    href: bookingHref("Consultation"),
    cta: "breast-faq:costs:booking",
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (The hidden price table)
  table: { caption: "Indicative breast cancer treatment prices at OncoXpert", treatment: "Treatment", price: "Price" },
} as const satisfies {
  factorsTitle: string;
  factors: readonly string[];
  pricesTitle: string;
  estimate: { label: string; service: AppointmentService; note: string; cta: string };
  booking: { label: string; href: string; cta: string };
  table: { caption: string; treatment: string; price: string };
};

/* 5 · #oncoxpert ----------------------------------------------------- */

// PENDING DOCTOR: final copy for this section. The client has not written it yet (they asked the
// doctor). Until then it holds ONLY sentences that already exist, word for word, as EXISTING or
// DOCTOR text on the breast page (imported from content/pages/breast-cancer.ts, never retyped),
// plus four NEW sub-headings. Set to false to hide the section (and its TOC entry and chip).
export const showOncoxpertSection = true;

/** Sentence `i` of an imported text (split after ". "); fails the build if it is not there. */
function sentenceOf(text: string, i: number) {
  const s = text.split(/(?<=\.)\s+(?=[A-Z])/)[i];
  if (!s) throw new Error(`breast-cancer-faq: sentence ${i} not found in "${text.slice(0, 40)}…"`);
  return s;
}
const surgeryCard = (key: (typeof surgery.cards)[number]["key"]) => {
  const card = surgery.cards.find((c) => c.key === key);
  if (!card) throw new Error(`breast-cancer-faq: no surgery card "${key}"`);
  return card;
};

/** Where each option tile links: the matching section of the breast page, or the robotic page. */
const BREAST = "/breast-cancer-hospital-bangalore/";
const roboticCard = surgeryCard("robotic");
/** The robotic surgery card's own link (/robotic-surgery/). */
const roboticHref = "link" in roboticCard ? roboticCard.link.href : "/robotic-surgery/";

export type OncoxpertOptionIcon =
  "surgery" | "chemotherapy" | "immunotherapy" | "radiotherapy" | "reconstruction" | "robotic";

export const oncoxpertSection = {
  approach: {
    id: "oncoxpert-treatment-approach",
    // SOURCE: NEW (sub-heading)
    title: "Treatment approach",
    sentences: [
      // SOURCE: DOCTOR (overview.paragraphs[0], its third sentence)
      sentenceOf(overview.paragraphs[0], 2),
      // SOURCE: DOCTOR (planning.staging.quote, whole)
      planning.staging.quote,
      // SOURCE: EXISTING (planning.staging.body, its first sentence)
      sentenceOf(planning.staging.body, 0),
      // SOURCE: EXISTING (surgery.cards "planning" body)
      surgeryCard("planning").body,
    ],
    // The tumor board around the patient: the roles the breast page names (planning.staging.roles,
    // labels taken from its EXISTING text) and the lead surgeon (surgeon.name, EXISTING).
    roles: [surgeon.name, ...planning.staging.roles],
  },
  expertise: {
    id: "oncoxpert-expertise",
    // SOURCE: NEW (sub-heading)
    title: "Dr. Sunil Navalgund's expertise",
    // SOURCE: EXISTING (name); DOCTOR (title, bio); NEW (portrait alt): all from `surgeon`
    name: surgeon.name,
    role: surgeon.title,
    bio: surgeon.bio,
    image: surgeon.image,
    profile: surgeon.profile,
    // Credential chips, from DOCTOR figures on the breast page (surgery.stat; outcomes: the computed
    // total of the stage cases with its DOCTOR label).
    chips: [
      `${surgery.stat.value}${surgery.stat.suffix} ${surgery.stat.label}`,
      `${sumBy(outcomes.stages, (s) => s.cases)} ${outcomes.totalLabel}`,
      `${outcomes.responses[0].value}${outcomes.responses[0].suffix} ${outcomes.responses[0].label}`,
      `${outcomes.responses[1].value}${outcomes.responses[1].suffix} ${outcomes.responses[1].label}`,
    ],
  },
  options: {
    id: "oncoxpert-treatment-options",
    // SOURCE: NEW (sub-heading)
    title: "Available treatment options",
    // Labels: the breast page's care-plan labels and surgery card titles (EXISTING), each linking to
    // where the breast page covers it.
    tiles: [
      ...overview.carePlan.panels.map((p) => ({
        key: p.key,
        label: p.label,
        href: `${BREAST}#${p.key === "surgery" ? "surgery" : "overview"}`,
      })),
      { key: "reconstruction", label: surgeryCard("reconstruction").title, href: `${BREAST}#surgery` },
      { key: "robotic", label: surgeryCard("robotic").title, href: roboticHref },
    ] satisfies { key: OncoxpertOptionIcon; label: string; href: string }[],
  },
  consultation: {
    id: "oncoxpert-consultation",
    // SOURCE: EXISTING (pricing.plan.title, set as this block's H3; pricing.plan.body)
    title: pricing.plan.title,
    body: pricing.plan.body,
    // SOURCE: EXISTING (the "Book Consultation" button of the breast page's #why-trust band)
    cta: { label: whyTrust.band.cta.label, service: whyTrust.band.cta.service, cta: "breast-faq:oncoxpert:book" },
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (Screen-reader labels)
  a11y: {
    board: "The tumor board around each patient",
    patient: "Patient",
    options: "Treatment options",
    clinics: "Our clinics",
  },
} as const;

/** 5 · #oncoxpert: no questions; its four H3 sub-blocks go in the TOC. */
export const oncoxpert = {
  questions: [],
  subheadings: [
    { id: oncoxpertSection.approach.id, title: oncoxpertSection.approach.title },
    { id: oncoxpertSection.expertise.id, title: oncoxpertSection.expertise.title },
    { id: oncoxpertSection.options.id, title: oncoxpertSection.options.title },
    { id: oncoxpertSection.consultation.id, title: oncoxpertSection.consultation.title },
  ],
} as const satisfies FaqSectionBody;

const bodies = {
  understanding,
  "treatment-options": treatmentOptions,
  "hormone-therapy": hormoneTherapy,
  costs,
  oncoxpert,
} as const satisfies Record<FaqTopicId, FaqSectionBody>;

/* ------------------------------------------------------------------ */
/* Derived (no copy below)                                             */
/* ------------------------------------------------------------------ */

export type FaqTopic = FaqTocEntry & FaqSectionBody;

/** The TOC entries with their questions: what the hero, the TOC and the sections render. */
export const topics: readonly FaqTopic[] = toc
  .filter((t) => t.id !== "oncoxpert" || showOncoxpertSection)
  .map((t) => ({ ...t, ...bodies[t.id] }));

/** For the hero's stat line. */
export const counts = {
  questions: topics.reduce((n, t) => n + t.questions.length, 0),
  topics: topics.length,
} as const;

// SOURCE: NEW. PENDING DOCTOR: approve. (At the end of #treatment-options: the advancements page)
export const advancementsLink = {
  label: "Latest advancements in breast cancer treatment",
  href: "/breast-cancer-treatment-advancements/",
  cta: "breast-faq:treatment-options:advancements",
} as const;
