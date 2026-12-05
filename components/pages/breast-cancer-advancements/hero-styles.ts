import type * as React from "react";

/** Class names from hero.css (plain CSS, `bta-` prefix). */
export const styles = {
  hero: "bta-hero",
  step: "bta-step",
  fadeUp: "bta-fadeUp",
  pop: "bta-pop",
  fade: "bta-fade",
  wash: "bta-wash",
  draw: "bta-draw",
  box: "bta-box",
  gradientText: "bta-gradientText",
} as const;

/** Step at `d` seconds after the intro (`dur`: a drawn line's duration); see hero.css. */
export const at = (d: number, dur?: number) =>
  ({ "--d": `${d}s`, ...(dur ? { "--dur": `${dur}s` } : {}) }) as React.CSSProperties;
