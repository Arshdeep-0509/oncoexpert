import type { Metadata } from "next";
import { site } from "@/content/site";

/** Metadata for a placeholder page: its title, kept out of search until it has content. */
export function blankMetadata(title: string): Metadata {
  return { title: { absolute: `${title} | ${site.name}` }, robots: { index: false, follow: true } };
}

/** An empty page under the header (its title only for screen readers) until its content is written. */
export function BlankPage({ title }: { title: string }) {
  return (
    <section aria-labelledby="page-title" className="min-h-[60svh] pt-(--header-h)">
      <h1 id="page-title" className="sr-only">
        {title}
      </h1>
    </section>
  );
}
