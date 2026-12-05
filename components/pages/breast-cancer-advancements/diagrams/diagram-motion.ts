/** Class names from ../diagrams.css (plain CSS, `btd-` prefix): the motions only these diagrams use. */
export const motion = {
  /** Rotates from --from through --mid (steady) to --rest (braked to a stop). */
  spin: "btd-spin",
  /** Anchored right; grows leftwards from --from-scale to full width. */
  growLeft: "btd-growLeft",
  /** Runs down by --run, --n times, then is gone. */
  pulse: "btd-pulse",
  /** Drifts right by --run, --n times (a slow blood flow), then rests. */
  flow: "btd-flow",
  /** Anchored left; shrinks to --to of its width. */
  shrinkX: "btd-shrinkX",
  /** Moves by (--tx, --ty) and stays there. */
  approach: "btd-approach",
} as const;
