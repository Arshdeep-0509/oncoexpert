"use client";

import * as React from "react";
import { Check, Hash, Link2 } from "lucide-react";
import { headingLinkLabels as labels } from "@/content/pages/breast-cancer-faq";
import { cn, focusRing } from "@/lib/utils";

const button =
  "grid size-9 shrink-0 place-items-center rounded-full text-muted transition-[opacity,color,background-color] duration-200 hover:bg-accent-soft hover:text-accent";

/**
 * Beside every H3 (outside it, so the heading's name stays the question): a "#" link to the
 * question itself and a button that copies that link. On hover devices they show when the heading
 * is hovered or focused (opacity); on touch they are always shown, faint. "Link copied" is
 * announced politely.
 */
export function HeadingLink({ id, className }: { id: string; className?: string }) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // No clipboard (insecure context, denied): the # link still works.
      history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <span
      className={cn(
        "flex shrink-0 items-center opacity-60 transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within/h:opacity-100 [@media(hover:hover)]:group-hover/h:opacity-100",
        className,
      )}
    >
      <a href={`#${id}`} aria-label={labels.link} className={cn(button, focusRing)}>
        <Hash className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </a>
      <button type="button" onClick={copy} aria-label={labels.copy} className={cn(button, focusRing)}>
        {copied ? (
          <Check className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Link2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? labels.copied : ""}
      </span>
    </span>
  );
}
