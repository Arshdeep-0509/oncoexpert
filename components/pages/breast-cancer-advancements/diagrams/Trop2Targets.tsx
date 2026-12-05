import { trop2Targets } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, fx } from "@/components/shared/diagram-fx/diagram-fx";

const drugPill =
  "rounded-[0.6em] bg-(--sec-accent-soft) px-3 py-2 text-center text-[13px] leading-snug font-semibold text-ink ring-1 ring-(--sec-accent)/20";
const subtypeCard =
  "rounded-lg bg-surface px-3 py-2.5 text-center text-[13px] leading-snug font-semibold text-ink shadow-soft-sm ring-1 ring-line in-data-[tone=alt]:bg-surface-alt";

function TargetNode({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-full bg-(--sec-accent) text-center text-white shadow-soft",
        className,
      )}
    >
      <span className="px-2 text-[12px] leading-tight font-semibold">{label}</span>
    </span>
  );
}

/*
 * md+ layout on a 160 × 96 box (the overlay keeps that ratio, so strokes never distort): the two
 * drugs on the left, the TROP2 node in the middle, the two subtypes on the right.
 */
const LEFT = [24, 72];
const curve = (x1: number, y1: number, x2: number, y2: number) =>
  `M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;

/**
 * #trop2-adcs: "One target, two subtypes". Two drugs feed into one target, the TROP2 protein, and
 * two branches draw out to the subtypes it offers options for. md+: left to right with drawn
 * connectors; phones: the same flow top to bottom. The drawing is aria-hidden; a list says the same.
 */
export function Trop2Targets() {
  const t = trop2Targets;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.35}>
        {/* md+ */}
        <div aria-hidden="true" className="relative hidden aspect-[160/96] w-full md:block">
          <svg viewBox="0 0 160 96" className="absolute inset-0 size-full overflow-visible">
            {LEFT.map((y, i) => (
              <path
                key={`in-${y}`}
                d={curve(56, y, 71, 48)}
                pathLength={1}
                fill="none"
                strokeWidth={0.7}
                strokeLinecap="round"
                className={fx.draw}
                style={{ stroke: "var(--sec-accent)", ...at(0.4 + i * 0.15, 0.6) }}
              />
            ))}
            {LEFT.map((y, i) => (
              <path
                key={`out-${y}`}
                d={curve(89, 48, 104, y)}
                pathLength={1}
                fill="none"
                strokeWidth={0.7}
                strokeLinecap="round"
                className={fx.draw}
                style={{ stroke: "var(--sec-accent)", ...at(1.3 + i * 0.15, 0.6) }}
              />
            ))}
          </svg>
          {t.drugs.map((d, i) => (
            <span
              key={d}
              className={cn("absolute left-0 w-[35%] -translate-y-1/2", drugPill, fx.rise)}
              style={{ top: `${(LEFT[i]! / 96) * 100}%`, ...at(0.1 + i * 0.12) }}
            >
              {d}
            </span>
          ))}
          <div className={cn("absolute top-1/2 left-1/2 aspect-square w-[21%] -translate-1/2", fx.pop)} style={at(0.9)}>
            <TargetNode label={t.target} className="size-full" />
          </div>
          {t.subtypes.map((s, i) => (
            <span
              key={s}
              className={cn("absolute right-0 w-[35%] -translate-y-1/2", subtypeCard, fx.rise)}
              style={{ top: `${(LEFT[i]! / 96) * 100}%`, ...at(1.7 + i * 0.15) }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Phones */}
        <div aria-hidden="true" className="flex flex-col items-center md:hidden">
          <div className="grid w-full gap-2">
            {t.drugs.map((d, i) => (
              <span key={d} className={cn(drugPill, fx.rise)} style={at(0.1 + i * 0.12)}>
                {d}
              </span>
            ))}
          </div>
          <span className={cn("h-6 w-px origin-top bg-(--sec-accent)", fx.growY)} style={at(0.4)} />
          <div className={fx.pop} style={at(0.7)}>
            <TargetNode label={t.target} className="size-24" />
          </div>
          <span className={cn("h-6 w-px bg-(--sec-accent)", fx.growY)} style={at(1)} />
          <div className="grid w-full grid-cols-2 gap-2">
            {t.subtypes.map((s, i) => (
              <span key={s} className={cn(subtypeCard, fx.rise)} style={at(1.3 + i * 0.15)}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {t.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
