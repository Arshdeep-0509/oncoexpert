import type { RichText } from "@/content/types";

/** A RichText as plain text, exactly as written (for meta, aria labels, JSON-LD, llms.txt, audits). */
export const richPlain = (t: RichText): string =>
  typeof t === "string" ? t : t.map((p) => (typeof p === "string" ? p : "em" in p ? p.em : p.drug)).join("");
