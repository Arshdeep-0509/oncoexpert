import { riskOrbit } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { CellStrip } from "@/components/pages/breast-cancer-faq/understanding/CellStrip";
import { RiskNodes } from "@/components/pages/breast-cancer-faq/understanding/RiskNodes";
import { diagramCard, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";
import "@/components/pages/breast-cancer-faq/diagram-fx.css";

/**
 * Q1 "Risk factor orbit": the cell-division strip, then the six risk factors around a breast cell
 * (a 2 × 3 grid on phones), then a muted footnote card with the answer's "However…" paragraph.
 */
export function RiskOrbit({ questionId, notes }: { questionId: string; notes: readonly string[] }) {
  return (
    <div className="space-y-4">
      <div className={diagramCard}>
        <InView className={fx.stage} threshold={0.4}>
          <CellStrip />
        </InView>
        <span aria-hidden="true" className="my-6 block h-px bg-line md:my-4" />
        <InView className={fx.stage} threshold={0.25}>
          <RiskNodes factors={riskOrbit.factors} label={riskOrbit.a11y.factors} questionId={questionId} />
        </InView>
      </div>

      {notes.length ? (
        <div className="rounded-lg border border-line bg-surface p-5 text-[15px] leading-relaxed text-muted md:p-6">
          <span
            className={cn(
              "mb-3 inline-flex min-h-7 items-center rounded-pill bg-accent-soft px-3 text-[11px] font-semibold tracking-[0.12em] text-accent uppercase",
            )}
          >
            {riskOrbit.badge}
          </span>
          {notes.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
