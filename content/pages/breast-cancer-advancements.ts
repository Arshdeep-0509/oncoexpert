/**
 * Every word on /breast-cancer-treatment-advancements/ (grows out of the breast page; a separate page).
 *
 * PENDING DOCTOR: clinical accuracy review, incl. availability in India. This page is about drugs,
 * trials and approvals: add no claim, number or drug that is not in the client's brief. `reviewedOn`
 * below stays empty until the doctor has reviewed it.
 *
 * SOURCE tags (see docs/PROJECT.md):
 *   CLIENT   → text the client supplied for this page. Render exactly: every em dash, quote mark,
 *              drug name and bracketed brand name. Gene names the brief sets in *asterisks* are
 *              stored as RichText `{ em: "…" }` runs and render in italics, without the asterisks.
 *   EXISTING → copied from the live site. Render exactly.
 *   DOCTOR   → from Dr. Sunil's own document. Render exactly.
 *   NEW      → labels, alt text, aria labels and captions we wrote. Pending the doctor's approval.
 *
 * Counts (advancements, subtypes) are computed from the data below, never typed in.
 *
 * STEP 1 of 5: meta, hero and the table of contents are filled; the section bodies are typed and
 * intentionally EMPTY. Steps 2–5 fill them.
 */
import type { PageMeta, RichText, TocIcon } from "@/content/types";
import { breastOgImage } from "@/content/pages/breast-cancer.images";
import { pricing, surgeon } from "@/content/pages/breast-cancer";
import type { AppointmentService } from "@/content/site";

export const pageSlug = "breast-cancer-advancements";

// SOURCE: NEW (page name in the booking form's hidden "page" field and analytics)
export const pageName = "Breast Cancer Treatment Advancements";

/** The <page> part of this page's data-cta labels (as lib/analytics.ts PAGE_KEYS). Not visible. */
export const analyticsPage = "breast-advancements";

/** The date the doctor reviewed this page's clinical content (YYYY-MM-DD). Empty until approved. */
// PENDING DOCTOR: clinical accuracy review, incl. availability in India.
export const reviewedOn = "";

/* ------------------------------------------------------------------ */
/* Metadata                                                            */
/* ------------------------------------------------------------------ */

export const meta = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (The brief gives no SEO title.)
  title: "Latest Advancements in Breast Cancer Treatment | OncoXpert",
  // SOURCE: NEW. PENDING DOCTOR: approve. (159 characters: the suggested 171-character line with
  // "treatment" dropped and "and" set as "&".)
  description:
    "Explore the latest breast cancer advancements: antibody-drug conjugates, oral SERDs, CDK4/6 inhibitors, immunotherapy, ctDNA liquid biopsies & gentler surgery.",
  canonical: "https://oncoxpert.in/breast-cancer-treatment-advancements/",
  ogImage: breastOgImage,
} as const satisfies PageMeta;

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** The five advancements, then the subtype table and the links, in page order (also the anchors). */
export type AdvancementId = "adcs" | "serds" | "targeted-inhibitors" | "immunotherapy" | "ctdna";
export type SectionId = AdvancementId | "by-subtype" | "explore";

/** Each advancement's accent (tokens --adv-<accent> and --adv-<accent>-soft in styles/themes/breast.css). */
export type AdvancementAccent = "rose" | "plum" | "coral" | "amber" | "violet";

export type TocEntry = {
  id: SectionId;
  /** The H2. */
  title: string;
  icon: TocIcon;
  /** Advancements only. */
  accent?: AdvancementAccent;
};

/** The diagrams of the advancements (components/pages/breast-cancer-advancements/diagrams.tsx). */
export type AdvDiagram =
  | "adc-mechanism"
  | "her2-spectrum"
  | "trop2-targets"
  | "esr1-resistance"
  | "serd-compare"
  | "serd-degrade"
  | "cell-cycle-brake"
  | "cdk46-expansion"
  | "pathway-cascade"
  | "checkpoint-unlock"
  | "perioperative-timeline"
  | "vaccine-training"
  | "ctdna-stream"
  | "ctdna-timeline"
  | "ctdna-decision"
  | "de-escalation";

/** One sub-point of an advancement: an H3 "insight block", its text and its diagram(s). */
export type Insight = {
  /** The H3's anchor (deep link). */
  id: string;
  title: string;
  text: RichText;
  diagrams: readonly AdvDiagram[];
  /** A status badge above the H3 (e.g. "In clinical trials"), so it is never read as an available treatment. */
  status?: string;
  /** A link under the text (e.g. to the breast page's surgery section). */
  link?: { label: string; href: string; cta: string };
};

/** An advancement section's body: an optional lead (with its own diagram), then its insight blocks. */
export type AdvancementBody = {
  lead?: RichText;
  leadDiagram?: AdvDiagram;
  insights: readonly Insight[];
};

/** The subtype comparison (#by-subtype). Steps 2–5 fill it; the hero counts its subtypes. */
/** Receptor pattern of a subtype's cell avatar: hormone receptors, HER2 receptors, or none. */
export type ReceptorPattern = "hr" | "her2" | "none";

/**
 * The subtype comparison (#by-subtype). Each row's advancements are stored as the items the CLIENT
 * cell lists, in order; joined with "; " they are the cell exactly. `href`: the section that explains
 * the item (none for items this page does not cover).
 */
export type SubtypeTable = {
  headers: readonly [string, string];
  rows: readonly {
    id: string;
    label: string;
    pattern: ReceptorPattern;
    items: readonly { text: RichText; href?: `#${SectionId}` }[];
  }[];
};

/** #explore: links onward. Steps 2–5 fill it. */
/** The mini animation on an explore card. */
export type ExploreMini = "subtypes" | "drops" | "adc";

/** #explore: the brief's follow-up topics, each linking to the section of this page that answers it. */
export type ExploreLinks = {
  links: readonly {
    title: string;
    description: string;
    href: `#${SectionId}`;
    icon: "layers" | "test-tube" | "target";
    mini: ExploreMini;
  }[];
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  // SOURCE: CLIENT (render exactly)
  h1: "What are the latest advancements in breast cancer treatment options?",
  // SOURCE: CLIENT (render exactly; the emphasised part of the H1 above, not new text)
  emphasis: "latest advancements",
  // SOURCE: CLIENT (render exactly)
  intro:
    "Breast cancer treatment has shifted rapidly from broad, one-size-fits-all chemotherapy toward hyper-targeted therapies tailored to a tumor's exact molecular and genetic profile. The most significant recent breakthroughs span antibody-drug conjugates, oral hormone therapies, immunotherapy, and de-escalated surgical approaches.",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Visible breadcrumb; the last item is this page.)
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Breast Cancer", href: "/breast-cancer-hospital-bangalore/" },
    { label: "Latest Advancements", href: "/breast-cancer-treatment-advancements/" },
  ],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Chip labels from the intro's second sentence; each jumps
  // to its section. De-escalated surgery is covered in #ctdna, "Treatment De-escalation".)
  chips: [
    { label: "Antibody-drug conjugates", target: "adcs", icon: "target" },
    { label: "Oral hormone therapies", target: "serds", icon: "pill" },
    { label: "Immunotherapy", target: "immunotherapy", icon: "shield" },
    { label: "De-escalated surgical approaches", target: "ctdna", icon: "droplet" },
  ],
  // SOURCE: NEW. PENDING DOCTOR: approve. (Words around the computed counts: "5 advancements · 3 subtypes compared")
  stats: {
    advancement: "advancement",
    advancements: "advancements",
    subtype: "subtype compared",
    subtypes: "subtypes compared",
    separator: "·",
  },
  // SOURCE: NEW. PENDING DOCTOR: approve. (Screen-reader / control labels)
  a11y: {
    breadcrumb: "Breadcrumb",
    chips: "Jump to a breakthrough",
    pause: "Pause animation",
    play: "Play animation",
  },
} as const satisfies {
  h1: string;
  emphasis: string;
  intro: string;
  breadcrumb: readonly { label: string; href: string }[];
  chips: readonly { label: string; target: SectionId; icon: TocIcon }[];
  stats: Record<"advancement" | "advancements" | "subtype" | "subtypes" | "separator", string>;
  a11y: Record<"breadcrumb" | "chips" | "pause" | "play", string>;
};

/** The hero's signature diagram, "The shift" (the intro's first sentence). */
export const shift = {
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels in the CLIENT intro's own words)
  before: "One-size-fits-all chemotherapy",
  after: "Hyper-targeted therapies",
  afterNote: "tailored to a tumor's exact molecular and genetic profile",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Text alternative for the drawing)
  a11y: {
    title: "The shift in breast cancer treatment",
    steps: [
      "Before: one-size-fits-all chemotherapy, where every cell is treated alike.",
      "After: hyper-targeted therapies, where tumors are grouped by their molecular and genetic profile and each group is reached by its own precise treatment.",
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Table of contents: the seven sections, in page order                */
/* ------------------------------------------------------------------ */

export const toc = [
  // SOURCE: CLIENT (render exactly: the five section titles)
  { id: "adcs", title: "Antibody-Drug Conjugates (ADCs)", icon: "target", accent: "rose" },
  { id: "serds", title: "Next-Generation Oral Hormone Therapies (SERDs)", icon: "pill", accent: "plum" },
  { id: "targeted-inhibitors", title: "Targeted Pathway Inhibitors & CDK4/6 Expansion", icon: "link", accent: "coral" },
  { id: "immunotherapy", title: "Immunotherapy & Cancer Vaccines", icon: "shield", accent: "amber" },
  { id: "ctdna", title: "Liquid Biopsies (ctDNA) & Treatment De-escalation", icon: "droplet", accent: "violet" },
  // SOURCE: NEW. PENDING DOCTOR: approve. (Labels for the table and the links)
  { id: "by-subtype", title: "Key advancements by breast cancer subtype", icon: "table" },
  { id: "explore", title: "Explore further", icon: "compass" },
] as const satisfies readonly TocEntry[];

// SOURCE: NEW. PENDING DOCTOR: approve. (Table of contents labels)
export const tocLabels = {
  title: "On this page",
  nav: "Sections on this page",
  open: "Open the list of sections",
  close: "Close",
  start: "Choose a section",
} as const;

/* ------------------------------------------------------------------ */
/* Section bodies (EMPTY: steps 2–5 fill them)                         */
/* ------------------------------------------------------------------ */

/* 1 · #adcs ---------------------------------------------------------- */

export const adcs = {
  // SOURCE: CLIENT (render exactly)
  lead: 'ADCs act as "smart bombs"—an antibody seeks out a specific protein on cancer cells and delivers a potent chemotherapy payload directly inside, sparing most healthy tissue.',
  leadDiagram: "adc-mechanism",
  insights: [
    {
      id: "her2-low-ultralow",
      // SOURCE: CLIENT (render exactly)
      title: 'Redefining "HER2-Low" and "HER2-Ultralow"',
      // SOURCE: CLIENT (render exactly; the drug name is set as a pill, its words unchanged)
      text: [
        "Historically, patients were classified strictly as HER2-positive or HER2-negative. Drugs like ",
        { drug: "trastuzumab deruxtecan (Enhertu)" },
        " have proven highly effective for patients with very low levels of HER2 expression, fundamentally changing how pathologists classify and treat what was previously labeled HER2-negative metastatic breast cancer.",
      ],
      diagrams: ["her2-spectrum"],
    },
    {
      id: "trop2-adcs",
      // SOURCE: CLIENT (render exactly)
      title: "TROP2-Targeted ADCs",
      // SOURCE: CLIENT (render exactly; drug names as pills)
      text: [
        "Medications such as ",
        { drug: "sacituzumab govitecan (Trodelvy)" },
        " and ",
        { drug: "datopotamab deruxtecan" },
        " target the TROP2 protein, offering new options for both triple-negative breast cancer (TNBC) and hormone receptor-positive (HR+) cancers that have stopped responding to endocrine therapy.",
      ],
      diagrams: ["trop2-targets"],
    },
  ],
} as const satisfies AdvancementBody;

/* 2 · #serds --------------------------------------------------------- */

/** The gene name, italic wherever it appears (CLIENT spelling). */
const ESR1 = { em: "ESR1" } as const;

export const serds = {
  // SOURCE: CLIENT (render exactly; "ESR1" in italics)
  lead: [
    "For HR-positive, HER2-negative breast cancer—the most common subtype—tumors frequently develop mutations in the ",
    ESR1,
    " gene, making them resistant to standard hormone blockers like aromatase inhibitors.",
  ],
  leadDiagram: "esr1-resistance",
  insights: [
    {
      id: "oral-serds",
      // SOURCE: CLIENT (render exactly)
      title: "Oral SERDs (Selective Estrogen Receptor Degraders)",
      // SOURCE: CLIENT (render exactly; drug names as pills)
      text: [
        "Previously, the only approved SERD (",
        { drug: "fulvestrant" },
        ") required painful monthly intramuscular injections. Newer oral options like ",
        { drug: "elacestrant (Orserdu)" },
        " and emerging agents (such as ",
        { drug: "camizestrant" },
        " and ",
        { drug: "imlunestrant" },
        ") bind to and degrade mutated estrogen receptors, allowing patients to take a daily pill rather than switching immediately to IV chemotherapy.",
      ],
      diagrams: ["serd-compare", "serd-degrade"],
    },
  ],
} as const satisfies AdvancementBody;

/* Diagram labels (all NEW, PENDING DOCTOR: approve; worded from the CLIENT text) ---- */

/** #adcs lead: "How an ADC works", four beats. */
export const adcMechanism = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "How an ADC works",
  antibody: "Antibody",
  payload: "Chemotherapy payload",
  healthy: "Healthy cell",
  cancer: "Cancer cell",
  beats: [
    "Seeks the target protein",
    "Binds the cancer cell",
    "Delivers the payload inside",
    "Spares most healthy tissue",
  ],
  replay: "Replay",
  /** Screen readers: the beats as an ordered list (the drawings are aria-hidden). */
  steps: [
    "An antibody carrying a chemotherapy payload travels among the cells and seeks out a target protein.",
    "It passes the healthy cells and binds the target protein on a cancer cell.",
    "The cancer cell draws it inside, and the payload is released there.",
    "The cancer cell is destroyed while most healthy tissue is spared.",
  ],
} as const;

/** #her2-low-ultralow: "The HER2 spectrum". */
export const her2Spectrum = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  historically: "Historically",
  now: "Now",
  positive: "HER2-positive",
  negative: "HER2-negative",
  low: "HER2-low",
  ultralow: "HER2-ultralow",
  drug: "trastuzumab deruxtecan (Enhertu)",
  previously: "Previously labeled HER2-negative",
  steps: [
    "Historically, two groups only: HER2-positive or HER2-negative.",
    "Now a continuous spectrum: what was previously labeled HER2-negative includes HER2-low and HER2-ultralow, with fewer and fewer HER2 receptors on the cells.",
    "Trastuzumab deruxtecan (Enhertu) is used across the HER2-low and HER2-ultralow zones.",
  ],
} as const;

/** #trop2-adcs: "One target, two subtypes". */
export const trop2Targets = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  target: "TROP2 protein",
  drugs: ["sacituzumab govitecan (Trodelvy)", "datopotamab deruxtecan"],
  subtypes: ["Triple-negative (TNBC)", "HR+ — stopped responding to endocrine therapy"],
  steps: [
    "Sacituzumab govitecan (Trodelvy) and datopotamab deruxtecan both target the TROP2 protein.",
    "This offers new options for triple-negative breast cancer (TNBC).",
    "And for hormone receptor-positive (HR+) cancers that have stopped responding to endocrine therapy.",
  ],
} as const;

/** #serds lead: "How resistance develops". */
export const esr1Resistance = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  badge: "HR+/HER2- · most common subtype",
  ai: "Aromatase inhibitor",
  estrogen: "Estrogen",
  receptor: "Estrogen receptor",
  mutation: [ESR1, " mutation"],
  quiet: "Less estrogen: the receptor goes quiet",
  active: [ESR1, " mutation: the receptor switches itself on"],
  resistant: "Resistant to standard hormone blockers",
  steps: [
    "In HR+/HER2- breast cancer, the most common subtype, the estrogen receptor drives growth.",
    "An aromatase inhibitor lowers the estrogen supply, and the receptor goes quiet.",
    [
      "An ",
      ESR1,
      " mutation changes the receptor's shape, so it switches itself on even with no estrogen and the growth signal returns.",
    ],
    "The tumor is then resistant to standard hormone blockers.",
  ],
} as const;

/** #oral-serds diagram 1: "Then vs now". */
export const serdCompare = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  before: { title: "Previously", drug: "fulvestrant", route: "monthly intramuscular injections" },
  after: {
    title: "Now",
    drug: "elacestrant (Orserdu)",
    emerging: "Emerging: camizestrant · imlunestrant",
    route: "daily pill",
  },
  instead: "rather than switching immediately to IV chemotherapy",
  calendar: { monthly: "One injection a month", daily: "One pill a day" },
} as const;

/** #oral-serds diagram 2: "Bind and degrade". */
export const serdDegrade = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  molecule: "Oral SERD",
  receptor: "Mutated estrogen receptor",
  captions: ["Binds", "Degrades"],
  steps: [
    "An oral SERD binds to the mutated estrogen receptor.",
    "The receptor is degraded: it breaks apart and is cleared away.",
  ],
} as const;
/* 3 · #targeted-inhibitors ------------------------------------------- */

/** Gene names, italic wherever they appear (CLIENT spelling). */
const PIK3CA = { em: "PIK3CA" } as const;
const AKT1 = { em: "AKT1" } as const;
const PTEN = { em: "PTEN" } as const;

export const targetedInhibitors = {
  insights: [
    {
      id: "cdk46-early-stage",
      // SOURCE: CLIENT (render exactly)
      title: "CDK4/6 Inhibitors in Early-Stage Disease",
      // SOURCE: CLIENT (render exactly; drug names as pills)
      text: [
        "Drugs like ",
        { drug: "abemaciclib (Verzenio)" },
        " and ",
        { drug: "ribociclib (Kisqali)" },
        "—long established in metastatic care—are now approved as adjuvant (post-surgery) therapies for high-risk, early-stage HR+/HER2- breast cancer to significantly lower recurrence rates.",
      ],
      diagrams: ["cell-cycle-brake", "cdk46-expansion"],
    },
    {
      id: "pi3k-akt-mtor",
      // SOURCE: CLIENT (render exactly)
      title: "PI3K/AKT/mTOR Pathway Drugs",
      // SOURCE: CLIENT (render exactly; gene names in italics, drug names as pills)
      text: [
        "For tumors carrying ",
        PIK3CA,
        ", ",
        AKT1,
        ", or ",
        PTEN,
        " alterations, targeted therapies like ",
        { drug: "capivasertib (Truqap)" },
        " and ",
        { drug: "inavolisib" },
        " block the signaling pathways that drive tumor survival and endocrine resistance.",
      ],
      diagrams: ["pathway-cascade"],
    },
  ],
} as const satisfies AdvancementBody;

/* 4 · #immunotherapy ------------------------------------------------- */

export const immunotherapy = {
  insights: [
    {
      id: "checkpoint-inhibitors-tnbc",
      // SOURCE: CLIENT (render exactly)
      title: "Checkpoint Inhibitors in Early TNBC",
      // SOURCE: CLIENT (render exactly; drug name as a pill)
      text: [
        "Combining ",
        { drug: "pembrolizumab (Keytruda)" },
        " with chemotherapy before and after surgery has become a standard of care for high-risk, early-stage triple-negative breast cancer, substantially improving pathologic complete response rates and event-free survival.",
      ],
      diagrams: ["checkpoint-unlock", "perioperative-timeline"],
    },
    {
      id: "personalized-vaccines",
      // SOURCE: CLIENT (render exactly)
      title: "Personalized mRNA & Peptide Vaccines",
      // SOURCE: CLIENT (render exactly)
      text: "Clinical trials are actively testing personalized neoantigen vaccines (similar to mRNA platforms) designed to train a patient's immune system to recognize and destroy microscopic residual cancer cells after surgery, aiming to prevent relapse in high-risk subtypes.",
      diagrams: ["vaccine-training"],
      // SOURCE: NEW. PENDING DOCTOR: approve. (So nobody reads this as an available treatment.)
      status: "In clinical trials",
    },
  ],
} as const satisfies AdvancementBody;

/* Step 3 diagram labels (all NEW, PENDING DOCTOR: approve; worded from the CLIENT text) ---- */

/** #cdk46-early-stage diagram 1: "Putting the brakes on division". */
export const cellCycleBrake = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Putting the brakes on division",
  phases: ["G1", "S", "G2", "M"],
  gear: "CDK4/6",
  drugs: ["abemaciclib (Verzenio)", "ribociclib (Kisqali)"],
  steps: [
    "A cell divides by going round a cycle: G1, S, G2 and M.",
    "CDK4/6 drives the step from G1 into S.",
    "Abemaciclib (Verzenio) and ribociclib (Kisqali) act as a brake on CDK4/6, and the cycle slows to a stop.",
  ],
} as const;

/** #cdk46-early-stage diagram 2: "Moving earlier". No numbers: the brief gives none. */
export const cdk46Expansion = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Moving earlier",
  stops: ["Early-stage", "Surgery", "Metastatic"],
  established: "long established in metastatic care",
  adjuvant: "after surgery (adjuvant)",
  who: "high-risk, early-stage HR+/HER2-",
  outcome: "Lower recurrence rates",
  steps: [
    "Abemaciclib (Verzenio) and ribociclib (Kisqali) were long established in metastatic care.",
    "They are now also approved after surgery (adjuvant) for high-risk, early-stage HR+/HER2- breast cancer.",
    "The aim: lower recurrence rates.",
  ],
} as const;

/**
 * #pi3k-akt-mtor: "Cutting the signal chain". PENDING DOCTOR: the brief does not say where each drug
 * acts; the diagram places inavolisib at PI3K and capivasertib (Truqap) at AKT. Set `perNode` to
 * false to show both as one bracket over the pathway instead.
 */
export const pathwayCascade = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Cutting the signal chain",
  nodes: ["PI3K", "AKT", "mTOR"],
  outcomes: ["Tumor survival", "Endocrine resistance"],
  alterations: [PIK3CA, AKT1, PTEN],
  alterationsLabel: "Alterations",
  drugs: { pi3k: "inavolisib", akt: "capivasertib (Truqap)" },
  /** PENDING DOCTOR: confirm the drug-to-node mapping (false: one bracket over the whole pathway). */
  perNode: true as boolean,
  pathway: "Block the pathway",
  steps: [
    "PI3K, AKT and mTOR pass a signal down the chain that drives tumor survival and endocrine resistance.",
    ["Tumors can carry ", PIK3CA, ", ", AKT1, " or ", PTEN, " alterations that switch this signal on."],
    "Targeted therapies such as inavolisib and capivasertib (Truqap) block the pathway, and the signal stops.",
  ],
} as const;

/** #checkpoint-inhibitors-tnbc diagram 1: "Releasing the brake on immunity". */
export const checkpointUnlock = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Releasing the brake on immunity",
  tCell: "T cell",
  cancer: "Cancer cell",
  checkpoint: "Checkpoint",
  drug: "pembrolizumab (Keytruda)",
  steps: [
    "A T cell meets a cancer cell, but a checkpoint 'handshake' between them stops it, like a lock.",
    "Pembrolizumab (Keytruda) slips between them and opens the lock.",
    "The T cell can attack, and the cancer cell fades.",
  ],
} as const;

/** #checkpoint-inhibitors-tnbc diagram 2: "Before and after surgery". */
export const perioperativeTimeline = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Before and after surgery",
  before: { label: "Before surgery", body: "pembrolizumab + chemotherapy" },
  surgery: "Surgery",
  after: { label: "After surgery", body: "pembrolizumab" },
  outcomes: ["Pathologic complete response ↑", "Event-free survival ↑"],
  tag: "Standard of care · high-risk early-stage TNBC",
} as const;

/** #personalized-vaccines: "Training the immune system". */
export const vaccineTraining = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Training the immune system",
  steps: ["Personalized neoantigen vaccine", "Train the immune system", "Find residual cells after surgery"],
  residual: "microscopic residual cancer cells",
  aim: "Aim: prevent relapse in high-risk subtypes",
  alt: [
    "A personalized neoantigen vaccine is made from the tumor's own markers, unique to each patient.",
    "It trains the patient's immune cells to recognize that pattern.",
    "After surgery, the trained cells find and destroy microscopic residual cancer cells.",
    "The aim is to prevent relapse in high-risk subtypes. These vaccines are still in clinical trials.",
  ],
} as const;
/* 5 · #ctdna --------------------------------------------------------- */

export const ctdna = {
  insights: [
    {
      id: "ctdna-liquid-biopsy",
      // SOURCE: CLIENT (render exactly)
      title: "Circulating Tumor DNA (ctDNA)",
      // SOURCE: CLIENT (render exactly)
      text: "Ultra-sensitive blood tests now detect microscopic fragments of tumor DNA shed into the bloodstream months or years before a recurrence appears on a scan. Oncologists are increasingly using ctDNA to monitor treatment response in real time and identify who needs intensified therapy versus who can safely avoid extra chemo.",
      diagrams: ["ctdna-stream", "ctdna-timeline", "ctdna-decision"],
    },
    {
      id: "less-invasive-surgery-radiation",
      // SOURCE: CLIENT (render exactly)
      title: "Less Invasive Surgery & Radiation",
      // SOURCE: CLIENT (render exactly)
      text: "Advances in neoadjuvant (pre-surgery) systemic therapy allow many tumors to shrink completely before an operation. Consequently, fewer patients require full axillary lymph node dissections (reducing lymphedema risk), and shorter, hypofractionated radiation schedules—or omitting radiation altogether in select low-risk, older patients—are becoming standard.",
      diagrams: ["de-escalation"],
      // SOURCE: NEW. PENDING DOCTOR: approve.
      link: {
        label: "How we approach breast surgery",
        href: "/breast-cancer-hospital-bangalore/#surgery",
        cta: "breast-adv:deescalation:surgery",
      },
    },
  ],
} as const satisfies AdvancementBody;

/* Step 4 diagram labels (all NEW, PENDING DOCTOR: approve; worded from the CLIENT text) ---- */

/** #ctdna-liquid-biopsy diagram 1: "DNA in the bloodstream". */
export const ctdnaStream = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "DNA in the bloodstream",
  shed: "Tumor DNA shed into the bloodstream",
  test: "Ultra-sensitive blood test",
  steps: [
    "A tumor sheds microscopic fragments of its DNA into the bloodstream.",
    "An ultra-sensitive blood test draws a sample and detects those fragments.",
  ],
} as const;

/** #ctdna-liquid-biopsy diagram 2: "Earlier warning". No time scale: the brief gives none. */
export const ctdnaTimeline = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Earlier warning",
  rows: ["ctDNA blood test", "Scan"],
  signal: "Signal",
  gap: "months or years earlier",
  steps: [
    "A ctDNA blood test can show a signal early.",
    "A scan shows the recurrence much later.",
    "The blood test can detect it months or years earlier.",
  ],
} as const;

/** #ctdna-liquid-biopsy diagram 3: "Guiding decisions". */
export const ctdnaDecision = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Guiding decisions",
  monitor: "Monitor treatment response in real time",
  up: "Needs intensified therapy",
  down: "Can safely avoid extra chemo",
  steps: [
    "ctDNA lets oncologists monitor treatment response in real time.",
    "It helps identify who needs intensified therapy,",
    "and who can safely avoid extra chemo.",
  ],
} as const;

/** #less-invasive-surgery-radiation: "Doing less, safely". Bars are illustrative: no numbers. */
export const deEscalation = {
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Doing less, safely",
  panels: ["Neoadjuvant therapy", "Fewer full axillary dissections", "Radiation schedules"],
  surgery: "Surgery",
  before: "Before",
  now: "Now",
  lymphedema: "Lower lymphedema risk",
  schedules: {
    long: "Longer schedule",
    short: "Shorter, hypofractionated",
    omitted: "Omitted in select low-risk, older patients",
  },
  steps: [
    "Neoadjuvant (pre-surgery) systemic therapy can shrink many tumors completely before the operation.",
    "So fewer patients need a full axillary lymph node dissection, which lowers the risk of lymphedema.",
    "Radiation schedules are shorter (hypofractionated), or radiation is omitted in select low-risk, older patients.",
  ],
} as const;

/* 6 · #by-subtype ---------------------------------------------------- */

const BRCA = { em: "BRCA" } as const;

/** The CLIENT table. Each row's items, joined with "; ", are its cell exactly. */
export const bySubtype = {
  // SOURCE: CLIENT (render exactly: the column headers)
  headers: ["Subtype", "Key Recent Advancements"],
  // SOURCE: CLIENT (render exactly; "ESR1" and "BRCA" in italics). `href`, `pattern`, `id`: NEW.
  rows: [
    {
      id: "hr-positive",
      label: "HR+ / HER2-",
      pattern: "hr",
      items: [
        { text: "Adjuvant CDK4/6 inhibitors (ribociclib, abemaciclib)", href: "#targeted-inhibitors" },
        { text: ["oral SERDs for ", ESR1, " mutations"], href: "#serds" },
        { text: "AKT/PI3K inhibitors (capivasertib, inavolisib)", href: "#targeted-inhibitors" },
      ],
    },
    {
      id: "her2",
      label: "HER2-Positive & HER2-Low",
      pattern: "her2",
      items: [
        {
          text: "Trastuzumab deruxtecan (Enhertu) expanding into HER2-low/ultralow and earlier lines of therapy",
          href: "#adcs",
        },
        { text: "tucatinib combinations for brain metastases" },
      ],
    },
    {
      id: "tnbc",
      label: "Triple-Negative (TNBC)",
      pattern: "none",
      items: [
        { text: "Perioperative pembrolizumab immunotherapy", href: "#immunotherapy" },
        { text: "TROP2-directed ADCs (sacituzumab govitecan)", href: "#adcs" },
        { text: ["PARP inhibitors for ", BRCA, " carriers"] },
      ],
    },
  ],
} as const satisfies SubtypeTable;

// SOURCE: NEW. PENDING DOCTOR: approve. (The explorer's labels)
export const subtypeExplorer = {
  tabs: "Breast cancer subtypes",
  read: "Read the section",
  caption: "Key recent advancements by breast cancer subtype",
  patterns: {
    hr: "Hormone receptors on the cell",
    her2: "HER2 receptors on the cell",
    none: "No hormone or HER2 receptors",
  },
} as const;
/* 7 · #explore ------------------------------------------------------- */

// PENDING DOCTOR: cards 2 and 3 ask what this page does not fully answer ("are they widely
// available?", "what side effects patients should watch for"). Supply those answers (we add them as
// sub-sections) or approve linking these cards to a consultation instead. No medical answer is
// written here.
export const explore = {
  links: [
    {
      // SOURCE: CLIENT (render exactly)
      title: "Compare treatments by breast cancer subtype",
      // SOURCE: CLIENT (render exactly)
      description:
        "Break down the standard and emerging treatments specifically for HR-positive, HER2-positive, and triple-negative breast cancer.",
      href: "#by-subtype",
      icon: "layers",
      mini: "subtypes",
    },
    {
      // SOURCE: CLIENT (render exactly)
      title: "Explain how liquid biopsies (ctDNA) work",
      // SOURCE: CLIENT (render exactly)
      description:
        "How do circulating tumor DNA (ctDNA) liquid biopsies work in breast cancer monitoring, and are they widely available?",
      href: "#ctdna",
      icon: "test-tube",
      mini: "drops",
    },
    {
      // SOURCE: CLIENT (render exactly)
      title: "Learn about antibody-drug conjugates (ADCs)",
      // SOURCE: CLIENT (render exactly)
      description:
        "Explain how antibody-drug conjugates like Enhertu work and what side effects patients should watch for.",
      href: "#adcs",
      icon: "target",
      mini: "adc",
    },
  ],
} as const satisfies ExploreLinks;

// SOURCE: NEW. PENDING DOCTOR: approve. (A quiet link under the cards to the FAQ page)
export const faqLink = {
  label: "More breast cancer questions, answered",
  href: "/breast-cancer-faq/",
  cta: "breast-adv:explore:faq",
} as const;

/* #consult: the closing band --------------------------------------- */

export const consult = {
  id: "consult",
  // SOURCE: NEW. PENDING DOCTOR: approve.
  title: "Is a newer treatment right for you?",
  // SOURCE: EXISTING (the breast page's pricing.plan.body, imported, never retyped)
  body: pricing.plan.body,
  // SOURCE: EXISTING (the breast page's lead-surgeon button label); NEW: service note, analytics label
  cta: {
    label: surgeon.cta.label,
    service: "Consultation",
    note: "Advanced treatment options",
    cta: "breast-adv:consult:book",
  },
  // SOURCE: EXISTING (the breast page's lead-surgeon card: label, name, portrait, profile link)
  surgeon: { label: surgeon.label, name: surgeon.name, image: surgeon.image, profile: surgeon.profile },
  // SOURCE: NEW. PENDING DOCTOR: approve.
  disclaimer:
    "This page is for general information and does not replace medical advice. Suitability and availability of these treatments in India vary; your oncologist will advise what fits your diagnosis.",
  // SOURCE: NEW. PENDING DOCTOR: approve. (Shown only once reviewedOn is set)
  lastReviewed: "Last reviewed",
} as const satisfies {
  id: string;
  title: string;
  body: string;
  cta: { label: string; service: AppointmentService; note: string; cta: string };
  surgeon: { label: string; name: string; image: { src: string; alt: string }; profile: { href: string } };
  disclaimer: string;
  lastReviewed: string;
};

const advancementBodies = {
  adcs,
  serds,
  "targeted-inhibitors": targetedInhibitors,
  immunotherapy,
  ctdna,
} as const satisfies Record<AdvancementId, AdvancementBody>;

/* ------------------------------------------------------------------ */
/* Derived (no copy below)                                             */
/* ------------------------------------------------------------------ */

export type Advancement = TocEntry & { id: AdvancementId; accent: AdvancementAccent } & AdvancementBody;

/** The five advancements (the TOC entries with an accent) with their bodies, in page order. */
export const advancements: readonly Advancement[] = toc.flatMap((t) =>
  "accent" in t ? [{ ...t, ...advancementBodies[t.id] }] : [],
);

/** For the hero's stat line. */
export const counts = {
  advancements: advancements.length,
  subtypes: bySubtype.rows.length as number,
} as const;
