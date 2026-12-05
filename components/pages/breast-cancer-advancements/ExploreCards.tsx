import type * as React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Target, TestTube, type LucideIcon } from "lucide-react";
import { explore, faqLink, type ExploreMini } from "@/content/pages/breast-cancer-advancements";
import { prefetchFor } from "@/lib/nav";
import { cn, focusRing } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { SubtypeAvatar } from "@/components/pages/breast-cancer-advancements/subtypes/SubtypeAvatar";

const icons: Record<(typeof explore.links)[number]["icon"], LucideIcon> = {
  layers: Layers,
  "test-tube": TestTube,
  target: Target,
};

/** Each card's tiny looping picture of its diagram. Decorative. */
const minis: Record<ExploreMini, () => React.ReactNode> = {
  // Three subtype cells, bobbing in turn
  subtypes: () => (
    <div className="flex items-end gap-1.5">
      {(["hr", "her2", "none"] as const).map((p, i) => (
        <span key={p} className="btd-bob block text-(--sec-accent)" style={at(i * 0.2)}>
          <SubtypeAvatar pattern={p} className="h-9 w-10" />
        </span>
      ))}
    </div>
  ),
  // Blood drops falling into a tube
  drops: () => (
    <svg viewBox="0 0 60 48" className="h-12 w-[60px]">
      <rect
        x="22"
        y="14"
        width="16"
        height="32"
        rx="7"
        strokeWidth={1.4}
        style={{ fill: "var(--surface)", stroke: "var(--line)" }}
      />
      <rect x="25" y="30" width="10" height="13" rx="4" style={{ fill: "var(--accent)", fillOpacity: 0.55 }} />
      {[0, 0.5].map((d) => (
        <path
          key={d}
          d="M30 2 c-2.2 3.2 -2.2 5.4 0 5.4 s2.2 -2.2 0 -5.4z"
          className={fx.drip}
          style={{ fill: "var(--accent)", ...at(d) }}
        />
      ))}
    </svg>
  ),
  // A tiny antibody gliding in to dock on a cell
  adc: () => (
    <svg viewBox="0 0 64 44" className="h-11 w-16">
      <circle
        cx="46"
        cy="22"
        r="14"
        strokeWidth={1.4}
        style={{ fill: "var(--accent-soft)", stroke: "var(--accent)" }}
      />
      <circle cx="31" cy="22" r="2.4" style={{ fill: "var(--accent)" }} />
      <g className="btd-glide">
        <path
          d="M10 22 H20 M20 22 L26 17 M20 22 L26 27"
          fill="none"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ stroke: "var(--ink)" }}
        />
        <circle cx="8" cy="22" r="3" style={{ fill: "var(--gold)" }} />
      </g>
    </svg>
  ),
};

/**
 * #explore: the brief's three follow-up topics as large link cards (icon, CLIENT title and
 * description), each jumping to the section of this page that answers it. Each card's mini picture
 * plays three times when it comes into view, then loops only while the card is hovered or focused;
 * the card lifts and its arrow nudges. Under them, a quiet link to the FAQ page.
 */
export function ExploreCards() {
  return (
    <div className="mt-10 space-y-6">
      <InView className={fx.stage} threshold={0.25}>
        <ul className="grid gap-4 md:grid-cols-3">
          {explore.links.map((l, i) => {
            const Icon = icons[l.icon];
            const Mini = minis[l.mini];
            return (
              <li key={l.href} className={fx.rise} style={at(i * 0.12)}>
                <a
                  href={l.href}
                  data-cta={`breast-adv:explore:${i + 1}`}
                  className={cn(
                    "btd-card group flex h-full flex-col gap-4 rounded-xl border border-line bg-surface p-6 shadow-soft-sm transition-[translate,border-color,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:border-(--sec-accent)/40 hover:shadow-soft focus-visible:-translate-y-1",
                    focusRing,
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-[14px] bg-(--sec-accent-soft) text-(--sec-accent)">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span aria-hidden="true">
                      <Mini />
                    </span>
                  </div>
                  <h3 className="font-display text-[1.25rem] leading-snug text-ink">{l.title}</h3>
                  <p className="flex-1 text-[15px] leading-relaxed text-muted">{l.description}</p>
                  <ArrowRight
                    className="size-5 text-(--sec-accent) transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </InView>

      <p>
        <Link
          href={faqLink.href}
          prefetch={prefetchFor(faqLink.href)}
          data-cta={faqLink.cta}
          className={cn(
            "group/link inline-flex min-h-11 items-center gap-2 font-semibold text-(--sec-accent) hover:underline",
            focusRing,
          )}
        >
          {faqLink.label}
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover/link:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </p>
    </div>
  );
}
