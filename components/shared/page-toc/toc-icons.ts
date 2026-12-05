import {
  Compass,
  Droplet,
  Hospital,
  IndianRupee,
  Link2,
  Pill,
  Ribbon,
  ShieldPlus,
  Stethoscope,
  Table2,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { TocIcon } from "@/content/types";

/** Icons of TOC entries (and the pages' hero chips and section badges). */
export const tocIcons: Record<TocIcon, LucideIcon> = {
  ribbon: Ribbon,
  stethoscope: Stethoscope,
  pill: Pill,
  "indian-rupee": IndianRupee,
  hospital: Hospital,
  link: Link2,
  target: Target,
  shield: ShieldPlus,
  droplet: Droplet,
  table: Table2,
  compass: Compass,
};
