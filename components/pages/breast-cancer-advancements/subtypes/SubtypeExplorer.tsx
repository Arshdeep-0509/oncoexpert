"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { bySubtype, subtypeExplorer, toc } from "@/content/pages/breast-cancer-advancements";
import { cn, focusRing } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { RichText } from "@/components/ui/RichText";
import { at, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { SubtypeAvatar } from "@/components/pages/breast-cancer-advancements/subtypes/SubtypeAvatar";

type Row = (typeof bySubtype.rows)[number];
const titleOf = (href: string) => toc.find((t) => `#${t.id}` === href)?.title;

const card = "flex h-full flex-col justify-between gap-3 rounded-lg bg-surface p-4 shadow-soft-sm ring-1 ring-line";

/**
 * #by-subtype "Subtype explorer" (the visual layer over the CLIENT table, which always renders under
 * it). Three tabs, each with a small cell showing the subtype's receptor pattern; the active tab's
 * advancements (the cell split on ";") stagger in as cards, each linking to the section that explains
 * it (items this page does not cover show plainly). The ARIA tabs pattern: arrow keys, Home and End
 * move between tabs; only the selected tab is in the tab order.
 */
export function SubtypeExplorer() {
  const e = subtypeExplorer;
  const rows: readonly Row[] = bySubtype.rows;
  const [active, setActive] = React.useState(rows[0]!.id);
  const baseId = React.useId();
  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const current = rows.find((r) => r.id === active) ?? rows[0]!;

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = rows.findIndex((r) => r.id === active);
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? rows[(i + 1) % rows.length]
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? rows[(i - 1 + rows.length) % rows.length]
          : event.key === "Home"
            ? rows[0]
            : event.key === "End"
              ? rows.at(-1)
              : undefined;
    if (!next) return;
    event.preventDefault();
    setActive(next.id);
    document.getElementById(tabId(next.id))?.focus();
  };

  return (
    <div className="mt-10 space-y-5">
      <div role="tablist" aria-label={e.tabs} className="grid gap-2 sm:grid-cols-3">
        {rows.map((r) => {
          const on = r.id === active;
          return (
            <button
              key={r.id}
              id={tabId(r.id)}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${baseId}-panel`}
              tabIndex={on ? 0 : -1}
              onKeyDown={onKeyDown}
              onClick={() => setActive(r.id)}
              className={cn(
                "relative isolate flex min-h-16 items-center gap-3 rounded-xl px-4 py-2 text-left text-sm font-semibold ring-1 transition-[translate] duration-300 ease-out-expo",
                on ? "text-white ring-transparent" : "bg-surface text-ink ring-line hover:-translate-y-0.5",
                focusRing,
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10 rounded-xl bg-(--sec-accent) opacity-0 transition-opacity duration-300",
                  on && "opacity-100",
                )}
              />
              <SubtypeAvatar
                pattern={r.pattern}
                className={cn("h-11 w-12 shrink-0", on ? "text-white" : "text-(--sec-accent)")}
              />
              <span>
                {r.label}
                <span className="sr-only">. {e.patterns[r.pattern]}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={tabId(current.id)}
        tabIndex={0}
        className={cn("rounded-xl", focusRing)}
      >
        {/* Remounted per tab, so its cards stagger in again */}
        <InView key={current.id} className={fx.stage} threshold={0.2}>
          <ul className="grid gap-3 md:grid-cols-3">
            {current.items.map((item, i) => {
              const href = "href" in item ? item.href : undefined;
              return (
                <li key={i} className={fx.rise} style={at(i * 0.1)}>
                  {href ? (
                    <a
                      href={href}
                      className={cn(
                        card,
                        "group transition-[translate] duration-300 hover:-translate-y-0.5",
                        focusRing,
                      )}
                    >
                      <span className="text-[15px] leading-snug text-ink">
                        <RichText text={item.text} />
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-(--sec-accent)">
                        {e.read}
                        <span className="sr-only">: {titleOf(href)}</span>
                        <ArrowRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  ) : (
                    <div className={card}>
                      <span className="text-[15px] leading-snug text-ink">
                        <RichText text={item.text} />
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </InView>
      </div>
    </div>
  );
}
