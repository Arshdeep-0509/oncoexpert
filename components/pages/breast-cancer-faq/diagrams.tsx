import type * as React from "react";
import { treatmentJourney, type FaqDiagram, type FaqQuestion } from "@/content/pages/breast-cancer-faq";
import { answerNote, answerNotes, answerSteps } from "@/components/pages/breast-cancer-faq/AnswerText";
import { RiskHighlight } from "@/components/pages/breast-cancer-faq/understanding/RiskHighlight";
import { RiskOrbit } from "@/components/pages/breast-cancer-faq/understanding/RiskOrbit";
import { SpreadMap } from "@/components/pages/breast-cancer-faq/understanding/SpreadMap";
import { EarlyDetection } from "@/components/pages/breast-cancer-faq/understanding/EarlyDetection";
import { TherapyWheel } from "@/components/pages/breast-cancer-faq/treatment/TherapyWheel";
import { ChemoTiming } from "@/components/pages/breast-cancer-faq/treatment/ChemoTiming";
import { ChemoComfort } from "@/components/pages/breast-cancer-faq/treatment/ChemoComfort";
import { TargetedLock } from "@/components/pages/breast-cancer-faq/treatment/TargetedLock";
import { CombinationPuzzle } from "@/components/pages/breast-cancer-faq/treatment/CombinationPuzzle";
import { TreatmentJourney } from "@/components/pages/breast-cancer-faq/treatment/TreatmentJourney";
import { HormoneCompare } from "@/components/pages/breast-cancer-faq/hormone/HormoneCompare";
import { EstrogenFactors } from "@/components/pages/breast-cancer-faq/hormone/EstrogenFactors";
import { CostExplorer } from "@/components/pages/breast-cancer-faq/costs/CostExplorer";

type DiagramEntry = {
  render: (question: FaqQuestion) => React.ReactNode;
  /** Wraps the whole question block (text and diagram), e.g. to pair bullets with nodes. */
  Wrapper?: (props: { children: React.ReactNode }) => React.ReactNode;
};

/** The diagram beside each answer, by the question's `diagram` key. Steps 3–5 add theirs here. */
export const diagrams: Record<FaqDiagram, DiagramEntry> = {
  "risk-orbit": {
    render: (q) => <RiskOrbit questionId={q.id} notes={answerNotes(q)} />,
    Wrapper: RiskHighlight,
  },
  "spread-map": { render: () => <SpreadMap /> },
  "early-detection": { render: () => <EarlyDetection /> },
  "therapy-wheel": { render: () => <TherapyWheel /> },
  "chemo-timing": { render: () => <ChemoTiming /> },
  "chemo-comfort": { render: () => <ChemoComfort /> },
  "targeted-lock": { render: () => <TargetedLock /> },
  "combination-puzzle": { render: () => <CombinationPuzzle /> },
  "treatment-journey": {
    render: (q) => (
      <TreatmentJourney
        steps={answerSteps(q)}
        icons={treatmentJourney.icons}
        label={treatmentJourney.label}
        note={answerNotes(q)[0]}
      />
    ),
  },
  "hormone-compare": { render: (q) => <HormoneCompare note={answerNotes(q)[0]} /> },
  "estrogen-factors": { render: () => <EstrogenFactors /> },
  "cost-explorer": {
    render: (q) => <CostExplorer disclaimer={answerNote(q, "disclaimer")} closing={answerNote(q, "closing")} />,
  },
};
