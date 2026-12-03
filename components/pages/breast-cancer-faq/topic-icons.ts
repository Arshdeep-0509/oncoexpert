import { Hospital, IndianRupee, Pill, Ribbon, Stethoscope, type LucideIcon } from "lucide-react";
import type { FaqTopicIcon } from "@/content/pages/breast-cancer-faq";

/** Icons of the five topics (hero chips, TOC, section badges). */
export const topicIcons: Record<FaqTopicIcon, LucideIcon> = {
  ribbon: Ribbon,
  stethoscope: Stethoscope,
  pill: Pill,
  "indian-rupee": IndianRupee,
  hospital: Hospital,
};
