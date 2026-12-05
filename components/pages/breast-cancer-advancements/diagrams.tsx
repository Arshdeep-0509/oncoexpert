import type * as React from "react";
import type { AdvDiagram } from "@/content/pages/breast-cancer-advancements";
import { AdcMechanism } from "@/components/pages/breast-cancer-advancements/diagrams/AdcMechanism";
import { Her2Spectrum } from "@/components/pages/breast-cancer-advancements/diagrams/Her2Spectrum";
import { Trop2Targets } from "@/components/pages/breast-cancer-advancements/diagrams/Trop2Targets";
import { Esr1Resistance } from "@/components/pages/breast-cancer-advancements/diagrams/Esr1Resistance";
import { SerdCompare } from "@/components/pages/breast-cancer-advancements/diagrams/SerdCompare";
import { SerdDegrade } from "@/components/pages/breast-cancer-advancements/diagrams/SerdDegrade";
import { CellCycleBrake } from "@/components/pages/breast-cancer-advancements/diagrams/CellCycleBrake";
import { Cdk46Expansion } from "@/components/pages/breast-cancer-advancements/diagrams/Cdk46Expansion";
import { PathwayCascade } from "@/components/pages/breast-cancer-advancements/diagrams/PathwayCascade";
import { CheckpointUnlock } from "@/components/pages/breast-cancer-advancements/diagrams/CheckpointUnlock";
import { PerioperativeTimeline } from "@/components/pages/breast-cancer-advancements/diagrams/PerioperativeTimeline";
import { VaccineTraining } from "@/components/pages/breast-cancer-advancements/diagrams/VaccineTraining";
import { CtdnaStream } from "@/components/pages/breast-cancer-advancements/diagrams/CtdnaStream";
import { CtdnaTimeline } from "@/components/pages/breast-cancer-advancements/diagrams/CtdnaTimeline";
import { CtdnaDecision } from "@/components/pages/breast-cancer-advancements/diagrams/CtdnaDecision";
import { DeEscalation } from "@/components/pages/breast-cancer-advancements/diagrams/DeEscalation";

/** Each advancement diagram, by its content key. Step 5 adds any more here. */
export const diagrams: Record<AdvDiagram, () => React.ReactNode> = {
  "adc-mechanism": AdcMechanism,
  "her2-spectrum": Her2Spectrum,
  "trop2-targets": Trop2Targets,
  "esr1-resistance": Esr1Resistance,
  "serd-compare": SerdCompare,
  "serd-degrade": SerdDegrade,
  "cell-cycle-brake": CellCycleBrake,
  "cdk46-expansion": Cdk46Expansion,
  "pathway-cascade": PathwayCascade,
  "checkpoint-unlock": CheckpointUnlock,
  "perioperative-timeline": PerioperativeTimeline,
  "vaccine-training": VaccineTraining,
  "ctdna-stream": CtdnaStream,
  "ctdna-timeline": CtdnaTimeline,
  "ctdna-decision": CtdnaDecision,
  "de-escalation": DeEscalation,
};
