import { Activity, Dna, Hourglass, Radiation, Users, Wine, type LucideIcon } from "lucide-react";
import type { RiskFactorIcon } from "@/content/pages/breast-cancer-faq";

/** Icons of Q1's risk-factor nodes. */
export const riskIcons: Record<RiskFactorIcon, LucideIcon> = {
  hourglass: Hourglass,
  users: Users,
  dna: Dna,
  activity: Activity,
  radiation: Radiation,
  wine: Wine,
};
