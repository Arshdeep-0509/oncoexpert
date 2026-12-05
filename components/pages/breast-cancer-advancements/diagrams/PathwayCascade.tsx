import type * as React from "react";
import { pathwayCascade } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { RichText } from "@/components/ui/RichText";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

const node =
  "grid h-12 min-w-24 place-items-center rounded-lg bg-surface px-4 text-sm font-semibold text-ink shadow-soft-sm ring-1 ring-line";
const flag =
  "inline-flex items-center rounded-pill bg-(--sec-accent-soft) px-2 py-0.5 text-[11px] font-semibold text-(--sec-accent) ring-1 ring-(--sec-accent)/25";
const drugPill =
  "rounded-[0.6em] bg-ink px-2.5 py-1 text-center text-[12px] leading-tight font-semibold text-white shadow-soft-sm";

const FLAGS_AT = 0.4;
const DOCK_AT = 2.2;
const DIM_AT = 3.5;

/** A connector between two rows, with signal pulses running down it (three runs, then still). */
function Connector({ d }: { d: number }) {
  return (
    <div className="relative mx-auto h-8 w-0.5 bg-line">
      <span
        className={cn("absolute top-0 -left-[3px] size-2 rounded-full bg-(--sec-accent)", motion.pulse)}
        style={{ ...at(d), "--run": "26px", "--n": "3" } as React.CSSProperties}
      />
    </div>
  );
}

/**
 * #pi3k-akt-mtor: "Cutting the signal chain". PI3K → AKT → mTOR, with signal pulses running down
 * into "Tumor survival" and "Endocrine resistance"; the three alteration flags light on the chain.
 * Then inavolisib docks at PI3K and capivasertib (Truqap) at AKT (PENDING DOCTOR: that mapping; with
 * `perNode` false both drugs sit on one bracket over the pathway), the pulses stop and the outcomes
 * dim. The drawing is aria-hidden; a list says the same.
 */
export function PathwayCascade() {
  const p = pathwayCascade;
  const [pik3ca, akt1, pten] = p.alterations;
  const flagsAt: readonly (readonly { em: string }[])[] = [[pik3ca, pten], [akt1], []];
  const drugAt = [p.drugs.pi3k, p.drugs.akt, null] as const;

  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.35}>
        <p className={diagramHeading}>{p.title}</p>
        <div aria-hidden="true" className="mt-4">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3">
            <span className="pb-1 text-right text-[11px] text-muted">{p.alterationsLabel}</span>
            <span />
            <span />
            {p.nodes.map((n, i) => (
              <div key={n} className="contents">
                {/* Alteration flags (left) */}
                <div className="flex flex-wrap justify-end gap-1 self-start pt-3.5">
                  {flagsAt[i]!.map((g, j) => (
                    <span key={g.em} className={cn(flag, fx.pop)} style={at(FLAGS_AT + i * 0.3 + j * 0.15)}>
                      <RichText text={[g]} />
                    </span>
                  ))}
                </div>
                {/* The node, and the connector below it */}
                <div>
                  <span className={node}>{n}</span>
                  <Connector d={0.3 + i * 0.35} />
                </div>
                {/* The drug docking at this node (right) */}
                <div className="self-start pt-2.5">
                  {p.perNode && drugAt[i] ? (
                    <span
                      className={cn(drugPill, "inline-block", fx.dock)}
                      style={{ ...at(DOCK_AT + i * 0.2), "--from-x": "36px" } as React.CSSProperties}
                    >
                      {drugAt[i]}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {/* Fallback (perNode false): one bracket over the whole pathway */}
          {!p.perNode ? (
            <p className={cn("mt-2 text-center", fx.rise)} style={at(DOCK_AT)}>
              <span className={drugPill}>
                {p.pathway}: {p.drugs.pi3k} · {p.drugs.akt}
              </span>
            </p>
          ) : null}

          {/* The outcomes the signal drives: they dim once it is cut */}
          <div className="mt-1 grid grid-cols-2 gap-2">
            {p.outcomes.map((o) => (
              <span
                key={o}
                className="relative isolate grid min-h-11 place-items-center overflow-hidden rounded-lg bg-(--sec-accent-soft) px-2 text-center text-[13px] font-semibold text-ink ring-1 ring-(--sec-accent)/20"
              >
                {/* Lit while the signal runs; fades once it is cut (the text stays readable) */}
                <span
                  className={cn("absolute inset-0 -z-10 bg-(--sec-accent)", fx.dim)}
                  style={{ ...at(DIM_AT), "--to": "0" } as React.CSSProperties}
                />
                <span className="rounded-pill bg-surface/85 px-2 py-0.5">{o}</span>
              </span>
            ))}
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {p.steps.map((s, i) => (
            <li key={i}>
              <RichText text={s} />
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
