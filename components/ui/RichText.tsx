import type { RichText as RichTextValue } from "@/content/types";

/**
 * Renders content RichText: plain runs as text, `em` runs (gene names such as ESR1) in <em>, and
 * `drug` runs (a drug name with its brand in brackets, exactly as written) as a subtle pill. The
 * words are unchanged, so the text reads the same to screen readers and search engines.
 */
export function RichText({ text }: { text: RichTextValue }) {
  if (typeof text === "string") return text;
  return text.map((part, i) => {
    if (typeof part === "string") return part;
    if ("em" in part) return <em key={i}>{part.em}</em>;
    return (
      <span
        key={i}
        className="rounded-[0.45em] bg-accent-soft/70 [box-decoration-break:clone] px-[0.25em] py-[0.05em] font-semibold text-ink ring-1 ring-accent/15 [-webkit-box-decoration-break:clone]"
      >
        {part.drug}
      </span>
    );
  });
}
