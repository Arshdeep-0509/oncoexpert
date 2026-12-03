import { Pill, Target, type LucideIcon } from "lucide-react";
import type { TherapyKey } from "@/content/pages/breast-cancer-faq";
import { treatmentIcons } from "@/components/pages/breast-cancer/treatment-icons";

/** The wheel's therapy icons: the breast page's treatment icons where they exist. */
export const therapyIcons: Record<TherapyKey, LucideIcon> = {
  surgery: treatmentIcons.surgery,
  chemotherapy: treatmentIcons.chemotherapy,
  radiation: treatmentIcons.radiotherapy,
  hormone: Pill,
  targeted: Target,
  immunotherapy: treatmentIcons.immunotherapy,
};
