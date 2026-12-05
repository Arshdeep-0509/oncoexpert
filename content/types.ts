/**
 * Shared TypeScript types for all content in /content.
 *
 * Content rules (see docs/PROJECT.md):
 *  - ALL visible text lives in /content; components never hardcode copy.
 *  - Every block is tagged with a comment:
 *      // SOURCE: EXISTING  copied from the live page. Render exactly.
 *      // SOURCE: DOCTOR    from the doctor's own document. Render exactly.
 *      // SOURCE: NEW       labels or headings we added. Pending the doctor's approval.
 *  - Numbers (prices, percentages, case counts) live here as numbers. Totals are
 *    computed (lib/content.ts), never typed in.
 */

/* ------------------------------------------------------------------ */
/* Themes and pages                                                    */
/* ------------------------------------------------------------------ */

/** One file per theme in styles/themes/<name>.css. */
export type ThemeName =
  | "home"
  | "breast"
  | "robotic"
  | "care"
  | "colorectal"
  | "endometrial"
  | "lung"
  | "ovarian"
  | "thyroid"
  | "urology"
  | "stomach";

/**
 * Header bar sizes and layout (components/layout/header/header-variants.ts), named after the hero
 * each was first built for. "dark": the robotic page's original bar (80 → 68px, CTA from md).
 * "light": the shared bar (64px; 76 → 64px on desktop, CTA from lg). Text colour over the hero
 * is a separate choice: HeroTone.
 */
export type HeaderVariant = "light" | "dark";

/** Tone of the hero the transparent header floats over: "dark" → white text, "light" → ink text. */
export type HeroTone = "light" | "dark";

/** Background tone of a page band (components/ui/section.tsx). */
export type SectionTone = "surface" | "alt" | "warm" | "plum" | "white" | "black" | "ink";

/** Visual style of a shared section: "soft" (rounded pills, display serif; the default) or "classic" (the robotic page's original look). */
export type SectionLook = "soft" | "classic";

export type PageMeta = {
  title: string;
  description: string;
  /** Absolute URL with trailing slash. */
  canonical: string;
  ogImage: { src: string; width: number; height: number };
};

/** One entry in content/pages/index.ts. */
export type PageEntry = {
  slug: string;
  /** URL path with trailing slash, e.g. "/breast-cancer-hospital-bangalore/". */
  path: string;
  title: string;
  theme: ThemeName;
  /** Mobile browser bar colour (generateViewport). */
  themeColor: string;
  /** app/sitemap.ts priority. Default 0.8. */
  sitemapPriority?: number;
  /** When the page's content last changed (YYYY-MM-DD): the sitemap's lastmod. Update it with the page. */
  lastModified: string;
  meta: PageMeta;
};

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

export type PageImage = {
  /** File name; the folder is the one in `src` (public/images/<page>/, or brand/, robotic/ … for reused photos). */
  file: string;
  src: string;
  pexelsId?: number;
  /** Empty string for decorative images (rendered with aria-hidden). */
  alt: string;
  decorative?: boolean;
  /** Stock photos only (Pexels); own photos have none. */
  credit?: { photographer: string; url: string };
  /** CSS object-position, e.g. "50% 30%". */
  focal: string;
  width: number;
  height: number;
};

export type Cta = {
  label: string;
  /** Site path, "#anchor", "tel:…" or an external URL. */
  href: string;
};

/** A number shown with a Counter / ProgressRing. */
export type Stat = {
  value: number;
  /** e.g. "₹" */
  prefix?: string;
  /** e.g. "%", "k", "+" */
  suffix?: string;
  label: string;
};

/** Icon shown on a FAQ card (components/shared/Faq.tsx). */
export type FaqIcon =
  "stethoscope" | "clipboard-list" | "heart-handshake" | "cpu" | "indian-rupee" | "shield-check" | "users" | "map-pin";

export type FaqItem = {
  question: string;
  /** One string per paragraph. */
  answer: readonly string[];
  icon: FaqIcon;
};

/** Google review, verbatim (reviewers' own spelling is preserved). */
export type Review = {
  /** Stable id for ordering per page. */
  id?: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  paragraphs: readonly string[];
  /** Page slugs where this review is hidden. */
  excludeOn?: readonly string[];
};

export type Location = {
  name: string;
  area: string;
  mapHref: string;
  image: { src: string; width: number; height: number } | null;
};

/** Heading block shared by most sections. `emphasis` = the one word set in Fraunces italic. */
export type SectionCopy = {
  eyebrow?: string;
  title: string;
  emphasis?: string;
  intro?: string;
};

/* ------------------------------------------------------------------ */
/* Shared comparison and chart sections                                */
/* ------------------------------------------------------------------ */

/** Icons of TechniqueCompare's points (components/shared/TechniqueCompare.tsx). */
export type TechniqueIcon = "view" | "instruments" | "access" | "incisions" | "recovery" | "complications";

/**
 * One side of TechniqueCompare, as a page's content file writes it. `Img` is the page's image key
 * (the page resolves it to a PageImage before passing the side on).
 */
export type TechniqueSideContent<Img = PageImage> = {
  /** Stable key (tabs, analytics). */
  key: string;
  /** The tab's label below lg. */
  label: string;
  title: string;
  body?: string;
  points: readonly { icon: TechniqueIcon; title: string; text?: string }[];
  image: Img;
  /** A link under the points, e.g. to /robotic-surgery/. `cta`: analytics label. */
  link?: { label: string; href: string; cta?: string };
  /** The photo drifts slowly (12s loop; stops on hover, off-screen, reduced motion). */
  drift?: boolean;
};

/** One bar of SurvivalChart (components/shared/SurvivalChart.tsx). */
export type ChartRow = { label: string; value: number };

/** Icons of SymptomGrid's cards (components/shared/SymptomGrid.tsx). */
export type SymptomIcon =
  "bloating" | "pelvic" | "full" | "urination" | "lump" | "cough" | "voice" | "swallow" | "pain" | "weight" | "nausea";

/** One card of SymptomGrid. `body` is shown by the "disclose" mode; `image` puts a photo on top. */
export type SymptomItem = {
  key: string;
  icon: SymptomIcon;
  title: string;
  body?: string;
  image?: { src: string; alt: string; focal: string };
};

/** One card of PackageCards (components/shared/PackageCards.tsx). */
export type PackageItem = {
  name: string;
  /** Small text above the price, e.g. "from", "per cycle from". */
  lead?: string;
  /** Rupees, as a number; it counts up, en-IN grouping. */
  price: number;
  prefix?: string;
  suffix?: string;
  /** e.g. "*" after the price (its footnote is the cards' `footnote`). */
  asterisk?: string;
  inclusions: readonly string[];
  cta: { label: string; service: import("@/content/site").AppointmentService; note?: string };
  featured?: boolean;
  /** The featured card's ribbon. */
  ribbon?: string;
  /** Optional small label above the name, e.g. "STANDARD CARE" (Urology). */
  tier?: string;
  /** Optional line under the price, e.g. "Traditional clinical approach" (Urology). */
  tagline?: string;
  /** Optional icon per inclusion (same order); without it every inclusion gets the check. */
  inclusionIcons?: readonly PackageIcon[];
};

/** Inclusion icons of PackageCards (components/shared/package-cards/icons.ts). */
export type PackageIcon =
  "efficacy" | "team" | "recovery" | "scarring" | "visualization" | "precision" | "cosmetic" | "discharge";

/** PackageCards' optional cycle estimator: "{n}", "{price}", "{total}" fill `sentence`. */
export type PackageEstimator = {
  title: string;
  label: string;
  sentence: string;
  unitPrice: number;
  min: number;
  max: number;
  initial: number;
};

/** What a page's content file gives PackageCards. */
export type PackageCardsContent = {
  items: readonly PackageItem[];
  footnote?: string;
  estimator?: PackageEstimator;
};

/* ------------------------------------------------------------------ */
/* Search and answer engines (the pages' .seo.ts files)                */
/* ------------------------------------------------------------------ */

/** One "Quick answers" item: the answer leads with the direct answer, 40–60 words. */
export type QuickAnswer = { question: string; answer: string };

/** A figure written once as a self-contained sentence, with its source and date when known. */
export type CitableStat = { sentence: string; source: string; date: string | null };

/** The condition a cancer page is about (schema.org MedicalCondition), from the page's own words. */
export type ConditionFacts = {
  name: string;
  alternateName: readonly string[];
  possibleTreatment: readonly string[];
  signOrSymptom: readonly string[];
};

/** A package price for schema.org Offer (`from`: the price is a starting price). */
export type OfferFacts = { name: string; price: number; from: boolean };

/** Search and answer-engine facts for one cancer page (content/pages/<page>.seo.ts). */
export type CancerPageSeo = {
  /** The page's name in breadcrumbs and the related strip, e.g. "Lung Cancer". */
  name: string;
  /** NEW: one sentence under the H1 that answers who, what and where. */
  definition: string;
  condition: ConditionFacts;
  quickAnswers: readonly QuickAnswer[];
  stats: readonly CitableStat[];
  offers: readonly OfferFacts[];
  /** One line for llms.txt: what the page is for. */
  purpose: string;
};

/* ------------------------------------------------------------------ */
/* Page table of contents (components/shared/page-toc)                 */
/* ------------------------------------------------------------------ */

/** Icon keys for TOC entries, hero chips and section badges (components/shared/page-toc/toc-icons.ts). */
export type TocIcon =
  | "ribbon"
  | "stethoscope"
  | "pill"
  | "indian-rupee"
  | "hospital"
  | "link"
  | "target"
  | "shield"
  | "droplet"
  | "table"
  | "compass";

/**
 * Text with italic runs, e.g. gene names: ["Mutations in the ", { em: "ESR1" }, " gene"]. A plain
 * string is the same as a one-part array. `drug`: a drug name exactly as written ("elacestrant
 * (Orserdu)"), shown as a subtle pill. Rendered by components/ui/RichText.tsx.
 */
export type RichText = string | readonly (string | { em: string } | { drug: string })[];
