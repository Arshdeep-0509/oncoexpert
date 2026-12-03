import Link from "next/link";
import { ArrowRight, IndianRupee, Info } from "lucide-react";
import { costCards, costExplorer } from "@/content/pages/breast-cancer-faq";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Counter } from "@/components/ui/Counter";
import { InView } from "@/components/ui/InView";
import { AppointmentButton } from "@/components/shared/AppointmentButton";
import { at, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/**
 * Q12 "Cost explorer": the factors that shape the cost (chips staggering in), the four indicative
 * prices from the breast page's cards (amount counting up, unit in small caps, a rose top line
 * drawing in; 2 × 2 on phones, 4 across from lg), the disclaimer in a calm, full-size info callout,
 * then a CTA band with the closing paragraph. A hidden table carries the four prices.
 */
export function CostExplorer({ disclaimer, closing }: { disclaimer?: string; closing?: string }) {
  const c = costExplorer;
  return (
    <div className="space-y-6">
      {/* What shapes your cost */}
      <InView className={fx.stage} threshold={0.4}>
        <p className={diagramHeading}>{c.factorsTitle}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {c.factors.map((f, i) => (
            <li
              key={f}
              className={cn(
                "rounded-pill bg-surface px-3.5 py-2 text-[13px] font-semibold text-ink ring-1 ring-line",
                fx.pop,
              )}
              style={at(i * 0.08)}
            >
              {f}
            </li>
          ))}
        </ul>
      </InView>

      {/* The prices */}
      <InView className={fx.stage} threshold={0.3}>
        <p className={diagramHeading}>{c.pricesTitle}</p>
        <ul aria-hidden="true" className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {costCards.map((card, i) => (
            <li
              key={card.key}
              className="relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface p-4 pt-5 shadow-soft-sm md:p-5 md:pt-6"
            >
              <span
                className={cn("absolute inset-x-0 top-0 h-1 bg-(image:--grad-accent)", fx.growX)}
                style={at(0.1 + i * 0.12)}
              />
              <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent">
                <IndianRupee className="size-[18px]" strokeWidth={1.75} />
              </span>
              <span className="mt-3 min-h-[2.75em] text-sm leading-snug font-semibold text-ink">{card.name}</span>
              <span className="mt-2 font-display text-[1.55rem] leading-none font-semibold text-ink md:text-[1.8rem]">
                <Counter value={card.amount} prefix="₹" delay={0.2 + i * 0.12} reserveWidth />
              </span>
              <span className="mt-2 text-[11px] font-semibold tracking-[0.12em] text-accent uppercase">
                {card.unit}
              </span>
            </li>
          ))}
        </ul>
      </InView>

      {/* The prices as a real table */}
      <div className="sr-only">
        <table>
          <caption>{c.table.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{c.table.treatment}</th>
              <th scope="col">{c.table.price}</th>
            </tr>
          </thead>
          <tbody>
            {costCards.map((card) => (
              <tr key={card.key}>
                <th scope="row">{card.name}</th>
                <td>{card.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* The disclaimer: full size, clearly visible */}
      {disclaimer ? (
        <p className="flex gap-3 rounded-lg border border-line bg-surface p-4 text-base leading-relaxed text-text md:p-5">
          <Info className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
          {disclaimer}
        </p>
      ) : null}

      {/* CTA band */}
      {closing ? (
        <div className="on-dark relative overflow-hidden rounded-xl bg-ink bg-(image:--grad-plum) p-6 text-white shadow-soft md:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-[radial-gradient(closest-side,var(--accent-glow),transparent)] opacity-25"
          />
          <p className="relative measure text-[17px] leading-relaxed text-white/90">{closing}</p>
          <div className="relative mt-5 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
            <AppointmentButton
              label={c.estimate.label}
              service={c.estimate.service}
              note={c.estimate.note}
              cta={c.estimate.cta}
              arrow
              fullWidthOnMobile
            />
            <Link
              href={c.booking.href}
              data-cta={c.booking.cta}
              className={buttonClasses({ variant: "onDark", fullWidthOnMobile: true, className: "gap-2" })}
            >
              {c.booking.label}
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
