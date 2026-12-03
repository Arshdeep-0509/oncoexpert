import type * as React from "react";

/** Class names from faq.css (plain CSS, `bfaq-` prefix). */
export const styles = {
  hero: "bfaq-hero",
  step: "bfaq-step",
  fadeUp: "bfaq-fadeUp",
  gradientText: "bfaq-gradientText",
  ribbon: "bfaq-ribbon",
  ribbonLine: "bfaq-ribbonLine",
  drift: "bfaq-drift",
} as const;

/** Entrance step at `d` seconds after the intro; see faq.css. */
export const at = (d: number) => ({ "--d": `${d}s` }) as React.CSSProperties;
