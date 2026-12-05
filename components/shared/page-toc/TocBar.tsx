"use client";

import * as React from "react";
import { motion, type MotionValue } from "motion/react";
import { ChevronDown, ListTree, X } from "lucide-react";
import { cn, focusRing } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { tocIcons } from "@/components/shared/page-toc/toc-icons";
import { scrollToAnchor } from "@/components/shared/page-toc/scroll-to-anchor";
import type { TocActive, TocLabels, TocTopic } from "@/components/shared/page-toc/toc-types";

type TocBarProps = {
  topics: readonly TocTopic[];
  labels: TocLabels;
  active: TocActive;
  progress: MotionValue<number>;
};

/**
 * Phones and tablets (under lg): a sticky "On this page" bar under the header, naming the section
 * in view, with a thin progress line (scaleX). Tapping it opens a bottom sheet with every H2 and
 * H3; choosing one closes the sheet, then scrolls there (the sheet's scroll lock is gone by then).
 */
export function TocBar({ topics, labels, active, progress }: TocBarProps) {
  const [open, setOpen] = React.useState(false);
  const pending = React.useRef<string | null>(null);
  const current = topics.find((t) => t.id === active.section);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    pending.current = id;
    setOpen(false);
  };

  const onCloseAutoFocus = (e: Event) => {
    const id = pending.current;
    if (!id) return;
    pending.current = null;
    e.preventDefault();
    requestAnimationFrame(() => scrollToAnchor(id));
  };

  return (
    <div className="sticky top-16 z-30 border-b border-line bg-white/95 shadow-soft-sm lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <Container>
          <SheetTrigger className={cn("flex min-h-14 w-full items-center gap-3 text-left", focusRing)}>
            <span className="grid size-9 shrink-0 place-items-center rounded-[12px] bg-accent-soft text-accent">
              <ListTree className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] leading-tight font-semibold tracking-[0.14em] text-muted uppercase">
                {labels.title}
              </span>
              <span className="block truncate font-display text-[15px] leading-snug text-ink">
                {current?.title ?? labels.start}
                {/* The visible text is the button's name (WCAG 2.5.3); the instruction follows it */}
                <span className="sr-only">. {labels.open}</span>
              </span>
            </span>
            <ChevronDown className="size-5 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
          </SheetTrigger>
        </Container>

        <SheetContent
          side="bottom"
          showCloseButton={false}
          aria-describedby={undefined}
          onCloseAutoFocus={onCloseAutoFocus}
          className="on-light max-h-[82svh] gap-0 rounded-t-xl border-t-0 bg-surface p-0 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-line py-2 pr-3 pl-5">
            <SheetTitle className="font-display text-lg text-ink">{labels.title}</SheetTitle>
            <SheetClose
              aria-label={labels.close}
              className={cn("grid size-12 place-items-center rounded-full text-ink hover:bg-accent-soft", focusRing)}
            >
              <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </SheetClose>
          </div>

          <nav aria-label={labels.nav} data-lenis-prevent className="overflow-y-auto overscroll-contain px-3 py-3">
            <ol className="space-y-1">
              {topics.map((t) => {
                const Icon = tocIcons[t.icon];
                const isActive = active.section === t.id;
                return (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      onClick={go(t.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-3 rounded-lg px-3 font-semibold text-ink transition-colors",
                        isActive ? "bg-accent-soft" : "hover:bg-surface-alt",
                      )}
                    >
                      <Icon className="size-[18px] shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                      {t.title}
                    </a>
                    {t.questions.length ? (
                      <ol className="mt-0.5 mb-2 ml-[30px] border-l border-line pl-3">
                        {t.questions.map((q) => (
                          <li key={q.id}>
                            <a
                              href={`#${q.id}`}
                              onClick={go(q.id)}
                              aria-current={active.question === q.id ? "location" : undefined}
                              className={cn(
                                "flex min-h-11 items-center rounded-md px-2 text-[15px] leading-snug",
                                active.question === q.id ? "text-accent" : "text-muted hover:text-ink",
                              )}
                            >
                              {q.question}
                            </a>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </nav>
        </SheetContent>
      </Sheet>

      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-(image:--grad-accent)"
      />
    </div>
  );
}
