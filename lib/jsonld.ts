import type { CancerPageSeo, ConditionFacts, Location, OfferFacts, PageMeta, QuickAnswer } from "@/content/types";
import { approvals } from "@/content/shared/approvals";
import { organization as org } from "@/content/shared/organization";
import { site } from "@/content/site";

/*
 * Structured data (JSON-LD) nodes shared by every page. The @ids are stable, so search engines
 * see one physician and one clinic across the site; each page links its own nodes to them.
 */

/** The physician. `description`: the page's EXISTING text about the doctor. */
export function physicianNode(description: string) {
  const { physician, clinic } = org;
  return {
    // Person too: jobTitle and worksFor are Person properties, which Physician alone does not have.
    "@type": ["Physician", "Person"],
    "@id": org.physicianId,
    name: physician.name,
    jobTitle: physician.jobTitle,
    medicalSpecialty: physician.specialty,
    description,
    hasCredential: physician.qualifications,
    image: `${site.url}${physician.image}`,
    telephone: clinic.telephone,
    worksFor: { "@id": org.clinicId },
    ...(physician.sameAs.length ? { sameAs: physician.sameAs } : {}),
  };
}

/** The clinic (MedicalClinic, a MedicalOrganization). */
export function clinicNode() {
  const { physician, clinic } = org;
  return {
    "@type": "MedicalClinic",
    "@id": org.clinicId,
    name: clinic.name,
    alternateName: clinic.alternateName,
    url: site.url,
    logo: `${site.url}${clinic.logo}`,
    telephone: clinic.telephone,
    email: site.contact.email,
    address: { "@type": "PostalAddress", ...clinic.address },
    medicalSpecialty: physician.specialty,
    sameAs: clinic.sameAs,
    hasMap: site.mainClinic.mapHref,
    // The clinics where the doctor sees patients (the Locations section on every page).
    location: site.locations.map((l) => ({ "@type": "Place", name: `${l.name}, ${l.area}`, hasMap: l.mapHref })),
  };
}

type FaqSource = { question: string; answer: readonly string[]; showLocations?: boolean };

/** FAQ cards as schema.org Questions; an answer that lists the clinics on the page lists them here too. */
export function faqQuestions(items: readonly FaqSource[], locations: readonly Location[]) {
  return items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: [...item.answer, ...(item.showLocations ? locations.map((l) => `${l.name}, ${l.area}`) : [])].join(" "),
    },
  }));
}

/** A <script type="application/ld+json"> payload: JSON with "<" escaped, so it can never close the tag. */
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

const abs = (href: string) => new URL(href, site.url).toString();

/** BreadcrumbList for a page: `items` from Home to the page itself. */
export function breadcrumbNode(pageUrl: string, items: readonly { label: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: abs(item.href),
    })),
  };
}

/** FAQPage from the "Quick answers" (only when they are rendered on the page). */
function faqPageNode(pageUrl: string, items: readonly QuickAnswer[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** The page's MedicalCondition; empty lists are left out. */
function conditionNode(pageUrl: string, c: ConditionFacts) {
  return {
    "@type": "MedicalCondition",
    "@id": `${pageUrl}#condition`,
    name: c.name,
    ...(c.alternateName.length ? { alternateName: c.alternateName } : {}),
    ...(c.possibleTreatment.length
      ? { possibleTreatment: c.possibleTreatment.map((name) => ({ "@type": "MedicalTherapy", name })) }
      : {}),
    ...(c.signOrSymptom.length
      ? { signOrSymptom: c.signOrSymptom.map((name) => ({ "@type": "MedicalSignOrSymptom", name })) }
      : {}),
  };
}

/** Package prices as Offers (INR; a starting price as priceSpecification.minPrice). */
function offerNodes(pageUrl: string, offers: readonly OfferFacts[]) {
  return offers.map((o, i) => ({
    "@type": "Offer",
    "@id": `${pageUrl}#offer-${i + 1}`,
    name: o.name,
    priceCurrency: "INR",
    ...(o.from
      ? { priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", minPrice: o.price } }
      : { price: o.price }),
    itemOffered: { "@type": "Service", name: o.name, provider: { "@id": org.clinicId } },
    offeredBy: { "@id": org.clinicId },
  }));
}

/** Speakable parts of a page: elements marked data-speakable (hero summary, quick answers). */
export const speakable = { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] };

/** The "Medically reviewed" facts, only once the doctor has reviewed the page (approvals). */
export const review = () =>
  approvals.medicalReview && approvals.lastReviewed
    ? { reviewedBy: { "@id": org.physicianId }, lastReviewed: approvals.lastReviewed }
    : {};

type CancerGraphInput = {
  meta: PageMeta;
  seo: CancerPageSeo;
  breadcrumb: readonly { label: string; href: string }[];
  /** The page's EXISTING text about the doctor. */
  physicianDescription: string;
};

/**
 * One @graph for a cancer page: MedicalWebPage (about its MedicalCondition, speakable, reviewed
 * once approved), Physician, MedicalClinic, BreadcrumbList, FAQPage when the quick answers are
 * shown, Offers when the prices are approved.
 */
export function cancerPageGraph({ meta, seo, breadcrumb, physicianDescription }: CancerGraphInput) {
  const url = meta.canonical;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${url}#condition` },
        audience: { "@type": "Patient" },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: abs(meta.ogImage.src),
        speakable,
        publisher: { "@id": org.clinicId },
        ...review(),
      },
      conditionNode(url, seo.condition),
      physicianNode(physicianDescription),
      clinicNode(),
      breadcrumbNode(url, breadcrumb),
      ...(approvals.quickAnswers && seo.quickAnswers.length ? [faqPageNode(url, seo.quickAnswers)] : []),
      ...(approvals.packageOffers ? offerNodes(url, seo.offers) : []),
    ],
  };
}

type ArticleGraphInput = {
  meta: PageMeta;
  breadcrumb: readonly { label: string; href: string }[];
  /** The condition the page is about, e.g. "Breast cancer". */
  about: string;
  /** The article's headline: the page's H1. */
  headline: string;
  /** When the content last changed (the registry's lastModified, YYYY-MM-DD). */
  dateModified: string;
  /** The doctor's review date (YYYY-MM-DD): empty until he has reviewed the page. */
  reviewedOn: string;
  /** The page's EXISTING / DOCTOR text about the doctor (for the reviewer node). */
  physicianDescription: string;
};

/**
 * One @graph for an editorial medical page (/breast-cancer-treatment-advancements/): a MedicalWebPage
 * about the MedicalCondition (audience Patient, speakable; `lastReviewed` and `reviewedBy` only once
 * the doctor has reviewed it), the Article it carries (headline = the H1, dateModified), the
 * BreadcrumbList and the MedicalClinic that publishes it (plus the Physician once he is the reviewer).
 * No FAQPage: the page is not in question-and-answer form.
 */
export function articlePageGraph({
  meta,
  breadcrumb,
  about,
  headline,
  dateModified,
  reviewedOn,
  physicianDescription,
}: ArticleGraphInput) {
  const url = meta.canonical;
  const reviewed = reviewedOn ? { lastReviewed: reviewedOn, reviewedBy: { "@id": org.physicianId } } : {};
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${url}#condition` },
        mainEntity: { "@id": `${url}#article` },
        audience: { "@type": "Patient" },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: abs(meta.ogImage.src),
        speakable,
        publisher: { "@id": org.clinicId },
        ...reviewed,
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description: meta.description,
        inLanguage: "en-IN",
        image: abs(meta.ogImage.src),
        dateModified,
        about: { "@id": `${url}#condition` },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        author: { "@id": org.clinicId },
        publisher: { "@id": org.clinicId },
      },
      { "@type": "MedicalCondition", "@id": `${url}#condition`, name: about },
      breadcrumbNode(url, breadcrumb),
      clinicNode(),
      ...(reviewedOn ? [physicianNode(physicianDescription)] : []),
    ],
  };
}

type FaqGraphInput = {
  meta: PageMeta;
  breadcrumb: readonly { label: string; href: string }[];
  /** The condition the page is about, e.g. "Breast cancer". */
  about: string;
  /** Every question on the page with its whole answer as text (every one renders visibly). */
  questions: readonly { question: string; answer: string }[];
};

/**
 * One @graph for an FAQ page (/breast-cancer-faq/): a MedicalWebPage about the MedicalCondition
 * (audience Patient, speakable, reviewed once approved), the FAQPage with every question, the
 * BreadcrumbList and the MedicalClinic it is published by. FAQPage is allowed here because every
 * answer is rendered on the page in full.
 */
export function faqPageGraph({ meta, breadcrumb, about, questions }: FaqGraphInput) {
  const url = meta.canonical;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${url}#condition` },
        mainEntity: { "@id": `${url}#faq` },
        audience: { "@type": "Patient" },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: abs(meta.ogImage.src),
        speakable,
        publisher: { "@id": org.clinicId },
        ...review(),
      },
      { "@type": "MedicalCondition", "@id": `${url}#condition`, name: about },
      faqPageNode(url, questions),
      breadcrumbNode(url, breadcrumb),
      clinicNode(),
    ],
  };
}

/**
 * The booking page: a WebPage about the MedicalClinic, which carries a ReserveAction whose target
 * is this page (the appointment form).
 */
export function bookingGraph(meta: PageMeta) {
  const url = meta.canonical;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": org.clinicId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        // The page has no hero paragraph of its own: its H1 ("Need Clarity?") and the definition.
        speakable: { ...speakable, cssSelector: ["#appointment-title", ...speakable.cssSelector] },
      },
      {
        ...clinicNode(),
        potentialAction: {
          "@type": "ReserveAction",
          name: "Book an appointment",
          target: {
            "@type": "EntryPoint",
            urlTemplate: url,
            inLanguage: "en-IN",
            actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"],
          },
          result: { "@type": "Reservation", name: "Appointment with Dr. Sunil Navalgund" },
        },
      },
      breadcrumbNode(url, [
        { label: "Home", href: "/" },
        { label: "Book Appointment", href: new URL(url).pathname },
      ]),
    ],
  };
}

/** The About page: a ProfilePage whose main entity is the Physician. */
export function aboutGraph(meta: PageMeta, physicianDescription: string) {
  const url = meta.canonical;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": org.physicianId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: abs(meta.ogImage.src),
        speakable,
      },
      physicianNode(physicianDescription),
      clinicNode(),
      breadcrumbNode(url, [
        { label: "Home", href: "/" },
        { label: "Dr. Sunil Navalgund", href: new URL(url).pathname },
      ]),
    ],
  };
}
