import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prefetchFor } from "@/lib/nav";
import { cn, focusRing } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/** A quiet "read further" link at the end of a section (a pill with an arrow), e.g. to another page. */
export function SectionNextLink({ link }: { link: { label: string; href: string; cta: string } }) {
  return (
    <Reveal className="mt-12 border-t border-line pt-10 md:mt-16">
      <Link
        href={link.href}
        prefetch={prefetchFor(link.href)}
        data-cta={link.cta}
        className={cn(
          "group/link inline-flex min-h-12 items-center gap-2 rounded-pill border border-accent/30 bg-surface px-6 font-semibold text-accent shadow-soft-sm transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-expo hover:border-accent hover:bg-accent hover:text-white hover:shadow-soft",
          focusRing,
        )}
      >
        {link.label}
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-300 group-hover/link:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </Link>
    </Reveal>
  );
}
