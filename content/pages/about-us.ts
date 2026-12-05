/**
 * Every word on /about-us/ (About Us).
 *
 * SOURCE tags (see docs/PROJECT.md):
 *   EXISTING → copied from the live page (https://oncoxpert.in/about-us/, 24 Oct 2026). Render exactly.
 *   NEW      → labels or headings we added. Pending the doctor's approval.
 *   PENDING DOCTOR → something only the doctor can confirm.
 *
 * Never paraphrase, shorten or "improve" EXISTING text: typos on the live page are kept (e.g.
 * "esophageal,stomach" without a space). The live page breaks some headings with <br>; those
 * breaks are layout, so each line is one string. Words the live page sets in blue are `emphasis`.
 * Shared copy is reused, not repeated here: the appointment block ("GET IN TOUCH" / "Need
 * Clarity?" and the form), reviews, videos, locations and the final call band
 * (content/shared/sections.ts). Images: content/pages/about-us.images.ts.
 */
import type { PageMeta, Stat } from "@/content/types";
import type { AboutImageKey } from "@/content/pages/about-us.images";
import { aboutOgImage } from "@/content/pages/about-us.images";
import type { AppointmentService } from "@/content/site";
import { surgeon } from "@/content/pages/home";
import { bookingHref } from "@/lib/booking";

// SOURCE: EXISTING (the hero intro; also the meta description)
// PENDING DOCTOR: "over a decade" here and "10+" (experience), "Over 25 years" on the booking
// page, "15+" on Home. Which number is right?
const intro =
  "At OncoXpert, our philosophy revolves around precision medicine and compassionate care. Dr. Navalgund brings over a decade of specialized expertise from premier institutions like Tata Memorial, focusing on innovative techniques that prioritize both cancer eradication and patient quality of life.";

/* ------------------------------------------------------------------ */
/* Metadata                                                            */
/* ------------------------------------------------------------------ */

export const meta = {
  // SOURCE: EXISTING (the live title, kept for SEO)
  // PENDING DOCTOR: a better title, not used yet:
  //   "About Dr. Sunil Navalgund, Surgical Oncologist in Bangalore | OncoXpert"
  title: "About US - oncoxpert.in",
  // SOURCE: NEW (152 characters). The live page has no written description: its meta description
  // is the SEO plugin's automatic excerpt, which starts with the header button and runs words
  // together ("For Appointment Leading Surgical Oncologist Meet Dr. SunilNavalgund MCh …").
  // PENDING DOCTOR: approve the description.
  description:
    "Meet Dr. Sunil Navalgund, surgical oncologist in Bengaluru: his training, robotic and laparoscopic cancer surgery, experience and the OncoXpert clinics.",
  canonical: "https://oncoxpert.in/dr-sunil-navalgund/",
  ogImage: aboutOgImage,
} as const satisfies PageMeta;

export const pageSlug = "about-us";

/* ------------------------------------------------------------------ */
/* Section content types                                               */
/* ------------------------------------------------------------------ */

/** A button that opens the booking page's form with `service` preselected (`href`). */
type BookingCta = { label: string; service: AppointmentService; href: string };

/** Icon keys, mapped to lucide icons in components/pages/about-us. */
export type CredentialIcon = "graduation" | "hospital" | "robot";
export type ExpertiseIcon = "breast" | "gi" | "uro" | "robotic";
export type TrustPointIcon = "shield" | "globe" | "message";

export type AboutHeroContent = {
  eyebrow: string;
  title: string;
  /** Words of `title` set in the accent (none on the live page). */
  emphasis?: string;
  subtitle: string;
  body: string;
  ctas: { primary: BookingCta; secondary: BookingCta };
  /** The caption on the portrait card. */
  card: { name: string; role: string };
  /** The four figures around the portrait ring (DoctorRing). */
  stats: readonly Stat[];
  image: AboutImageKey;
  a11y: { stats: string; pause: string; play: string };
};

export type CredentialsContent = {
  /** "Dr. Sunil Navalgund · Surgical Oncologist & Founder" above the title. */
  byline: { name: string; role: string };
  title: string;
  items: readonly { icon: CredentialIcon; title: string; body: string }[];
};

export type JourneyContent = {
  title: string;
  emphasis: string;
  intro: string;
  stages: readonly { stage: string; title: string; body: string }[];
};

export type QuoteContent = { text: string; attribution: string };

export type ExpertiseContent = {
  title: string;
  intro: string;
  all: { label: string; href: string };
  /** Each card's photo (Robotic: the large tile). */
  cards: readonly {
    icon: ExpertiseIcon;
    title: string;
    body: string;
    link: { label: string; href: string };
    image: AboutImageKey;
  }[];
  a11y: { list: string };
};

export type ExperienceContent = { stat: Stat; a11y: { pause: string; play: string } };

export type WhyTrustContent = {
  title: string;
  emphasis: string;
  points: readonly { icon: TrustPointIcon; title: string; body: string }[];
};

/* ------------------------------------------------------------------ */
/* #hero                                                               */
/* ------------------------------------------------------------------ */

export const hero = {
  // SOURCE: EXISTING
  eyebrow: "Leading Surgical Oncologist",
  title: "Meet Dr. Sunil Navalgund",
  subtitle: "MCh Surgical Oncology | Specialist in Robotic, Laparoscopic & Organ Preservation Surgery",
  body: intro,
  // SOURCE: EXISTING (labels). Both link to the booking page, as on the live site, now with the
  // matching service preselected in its form (?service=…).
  ctas: {
    primary: {
      label: "Book Consultation",
      service: "Consultation",
      href: bookingHref("Consultation", null, "/dr-sunil-navalgund/"),
    },
    secondary: {
      label: "Get Second Opinion",
      service: "Second Opinion",
      href: bookingHref("Second Opinion", null, "/dr-sunil-navalgund/"),
    },
  },
  // SOURCE: EXISTING
  card: { name: "Dr. Sunil Navalgund", role: "Surgical Oncologist & Founder" },
  // SOURCE: EXISTING (Home's four figures, shown around the same portrait ring: kept in one place,
  // `surgeon.stats` in content/pages/home.ts; the client's review, 30 Oct 2026, asked for Home's
  // ring here). PENDING DOCTOR: "15+ YEARS EXPERIENCE" now sits on the same page as "over a
  // decade" (the intro) and "10+" (#experience); see the note on `intro`.
  stats: surgeon.stats,
  image: "doctor",
  // SOURCE: NEW (screen-reader labels)
  a11y: { stats: "Dr. Sunil Navalgund in numbers", pause: "Pause animation", play: "Play animation" },
} as const satisfies AboutHeroContent;

/* ------------------------------------------------------------------ */
/* #credentials                                                        */
/* ------------------------------------------------------------------ */

export const credentials = {
  // SOURCE: EXISTING (the portrait card's caption, shown above the title)
  byline: hero.card,
  // SOURCE: EXISTING
  title: "Academic Excellence & Training",
  items: [
    {
      icon: "graduation",
      title: "MCh Surgical Oncology",
      body: "Super-specialization from a premier medical institution, mastering complex oncological procedures and surgical planning.",
    },
    {
      icon: "hospital",
      title: "Tata Memorial Center",
      body: "Rigorous clinical training at India’s foremost cancer institute, specializing in advanced surgical techniques and multi-disciplinary care.",
    },
    {
      icon: "robot",
      title: "Robotic Specialist",
      body: "Certified in Da Vinci Robotic Surgery, providing patients with minimally invasive options that offer faster recovery and superior precision.",
    },
  ],
} as const satisfies CredentialsContent;

/* ------------------------------------------------------------------ */
/* #journey                                                            */
/* ------------------------------------------------------------------ */

export const journey = {
  // SOURCE: EXISTING ("Excellence" is the word the live page sets in blue)
  title: "The Path to Excellence",
  emphasis: "Excellence",
  intro: "A legacy built on years of dedication, research, and thousands of successful procedures.",
  stages: [
    {
      stage: "FOUNDATION",
      title: "MS & Initial Clinical Training",
      body: "Establishing a strong foundation in general surgery with a focus on patient outcomes and surgical ethics.",
    },
    {
      stage: "SPECIALIZATION",
      title: "MCh at Premier Oncology Centers",
      body: "Intensive specialization in surgical oncology, rotating through various departments including Breast, GI, and Uro-Oncology.",
    },
    {
      stage: "INNOVATION",
      title: "Robotic & Minimal Access Fellowship",
      body: "Adopting the latest technological advancements in cancer care to minimize morbidity and enhance recovery times.",
    },
    {
      stage: "FOUNDING",
      title: "Inception of OncoXpert",
      body: "Creating a center of excellence where advanced science meets compassionate, individualized patient journeys.",
    },
  ],
} as const satisfies JourneyContent;

/* ------------------------------------------------------------------ */
/* #quote                                                              */
/* ------------------------------------------------------------------ */

export const quote = {
  // SOURCE: EXISTING (the curly quotes and the ellipsis are the live page's own characters)
  text: "“Treating Patients, Not Just Cancer… every patient deserves personalized care that combines advanced medical science with compassion.”",
  attribution: "DR. SUNIL NAVALGUND",
} as const satisfies QuoteContent;

/* ------------------------------------------------------------------ */
/* #expertise                                                          */
/* ------------------------------------------------------------------ */

export const expertise = {
  // SOURCE: EXISTING
  title: "Surgical Expertise",
  intro: "Comprehensive oncology services powered by advanced surgical science.",
  // SOURCE: EXISTING (label). SOURCE: NEW (target: on the live page it is not a link; this is Home's
  // services section).
  all: { label: "View All Services", href: "/#services" },
  // SOURCE: EXISTING (titles, text, "Learn more"). SOURCE: NEW (targets: on the live page the
  // "Learn more" labels are not links). Breast and Robotic point to their rebuilt pages.
  // Uro-Oncology points to the rebuilt Urology page.
  // PENDING DOCTOR: GI Oncology points to the Colorectal Cancer page; now that Stomach Cancer is
  // rebuilt too, keep Colorectal or point it at /stomach-cancer/?
  cards: [
    {
      icon: "breast",
      title: "Breast Cancer",
      body: "Specializing in breast conserving surgeries and sentinel lymph node biopsies.",
      link: { label: "Learn more", href: "/breast-cancer-hospital-bangalore/" },
      image: "specialtyBreast",
    },
    {
      icon: "gi",
      title: "GI Oncology",
      body: "Expertise in esophageal,stomach, and colorectal cancer resections.",
      link: { label: "Learn more", href: "/colon-cancer-hospital-bangalore/" },
      image: "expertiseGi",
    },
    {
      icon: "uro",
      title: "Uro-Oncology",
      body: "Advanced management of prostate, bladder, and kidney malignancies.",
      link: { label: "Learn more", href: "/urology/" },
      image: "expertiseUro",
    },
    {
      icon: "robotic",
      title: "Robotic Surgery",
      body: "Minimally invasive approach for complex abdominal and pelvic cancers.",
      link: { label: "Learn more", href: "/robotic-surgery/" },
      image: "roboticArms",
    },
  ],
  // SOURCE: NEW (screen-reader label of the phone swipe row)
  a11y: { list: "Surgical expertise" },
} as const satisfies ExpertiseContent;

/* ------------------------------------------------------------------ */
/* #experience                                                         */
/* ------------------------------------------------------------------ */

export const experience = {
  // SOURCE: DOCTOR (the client review, 5 Nov 2026; was 10+)
  // PENDING DOCTOR: the years mismatch (see intro).
  stat: { value: 15, suffix: "+", label: "Years of Specialized Oncological Experience" },
  // SOURCE: NEW (screen-reader labels of the ring's pause button)
  a11y: { pause: "Pause animation", play: "Play animation" },
} as const satisfies ExperienceContent;

/* ------------------------------------------------------------------ */
/* #why-trust                                                          */
/* ------------------------------------------------------------------ */

export const whyTrust = {
  // SOURCE: EXISTING ("Dr. Sunil Navalgund" is the line the live page sets in blue)
  title: "Why Patients Trust Dr. Sunil Navalgund",
  emphasis: "Dr. Sunil Navalgund",
  points: [
    {
      icon: "shield",
      title: "Organ Preservation",
      body: "Prioritizing surgical techniques that preserve organ function and physical appearance without compromising cancer control.",
    },
    {
      icon: "globe",
      title: "International Standards",
      body: "Practicing evidence-based medicine following global protocols established by NCCN and ESMO guidelines.",
    },
    {
      icon: "message",
      title: "Transparent Communication",
      body: "A commitment to clear, empathetic dialogue, ensuring patients and families understand every step of the journey.",
    },
  ],
} as const satisfies WhyTrustContent;

/* ------------------------------------------------------------------ */
/* Shared sections (copy in content/shared/sections.ts)                */
/* ------------------------------------------------------------------ */

/** Buttons that name no service (header, menu, action bar) preselect this one. */
// SOURCE: NEW (choice; the first of the live "Service Required" options)
export const defaultAppointmentService: AppointmentService = "Consultation";
