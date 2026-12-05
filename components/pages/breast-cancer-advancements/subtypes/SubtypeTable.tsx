import * as React from "react";
import { bySubtype, subtypeExplorer } from "@/content/pages/breast-cancer-advancements";
import { RichText } from "@/components/ui/RichText";

/** A row's cell exactly as the client wrote it: its items joined with "; ". */
function Cell({ items }: { items: (typeof bySubtype.rows)[number]["items"] }) {
  return items.map((item, i) => (
    <React.Fragment key={i}>
      {i > 0 ? "; " : null}
      <RichText text={item.text} />
    </React.Fragment>
  ));
}

/**
 * The CLIENT table, always rendered: the source of truth for search engines and screen readers (the
 * explorer above it is the visual layer). A real <table> on desktop; on phones the same table stacks
 * into cards (each cell labelled by its column). The explicit ARIA roles keep it a table for
 * screen readers when the stacked layout changes its display.
 */
export function SubtypeTable() {
  const [subtypeHeader, advancementsHeader] = bySubtype.headers;
  return (
    <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
      <table role="table" className="w-full border-collapse text-left text-[15px] leading-relaxed">
        <caption className="sr-only">{subtypeExplorer.caption}</caption>
        <thead role="rowgroup" className="max-md:sr-only">
          <tr role="row" className="bg-(--sec-accent-soft)">
            <th role="columnheader" scope="col" className="w-[30%] px-5 py-3 font-semibold text-ink">
              {subtypeHeader}
            </th>
            <th role="columnheader" scope="col" className="px-5 py-3 font-semibold text-ink">
              {advancementsHeader}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:block">
          {bySubtype.rows.map((row) => (
            <tr
              role="row"
              key={row.id}
              className="border-t border-line first:border-t-0 max-md:block max-md:px-5 max-md:py-4 md:first:border-t"
            >
              <th
                role="rowheader"
                scope="row"
                className="px-5 py-4 align-top font-semibold text-ink max-md:block max-md:p-0 max-md:before:block max-md:before:text-[11px] max-md:before:font-semibold max-md:before:tracking-[0.12em] max-md:before:text-muted max-md:before:uppercase max-md:before:content-[attr(data-label)]"
                data-label={subtypeHeader}
              >
                {row.label}
              </th>
              <td
                role="cell"
                className="px-5 py-4 align-top text-text max-md:mt-3 max-md:block max-md:p-0 max-md:before:block max-md:before:text-[11px] max-md:before:font-semibold max-md:before:tracking-[0.12em] max-md:before:text-muted max-md:before:uppercase max-md:before:content-[attr(data-label)]"
                data-label={advancementsHeader}
              >
                <Cell items={row.items} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
