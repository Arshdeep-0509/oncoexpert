import type * as React from "react";

/** Class names from diagram-fx.css (plain CSS, `bfu-` prefix): one-time entrances keyed off InView. */
export const fx = {
  stage: "bfu-stage",
  box: "bfu-box",
  pop: "bfu-pop",
  fade: "bfu-fade",
  rise: "bfu-rise",
  growY: "bfu-growY",
  growX: "bfu-growX",
  draw: "bfu-draw",
  slide: "bfu-slide",
  halo: "bfu-halo",
  /** Scales down to --to (a shrinking tumour). */
  shrink: "bfu-shrink",
  /** Turns from --from to its resting rotate (a gauge needle settling). */
  settle: "bfu-settle",
  /** Glides in from (--from-x, --from-y) (a medicine docking, a puzzle piece clicking in). */
  dock: "bfu-dock",
  /** Fades from full to its resting opacity (a signal dying away). */
  dim: "bfu-dim",
  /** Drifts to (--tx, --ty) and fades to --to (a receptor breaking into fragments). */
  scatter: "bfu-scatter",
  /** A drop falling a few times, then still. */
  drip: "bfu-drip",
} as const;

/** Step at `d` seconds after the stage comes into view (`dur`: a drawn line's duration). */
export const at = (d: number | string, dur?: number) =>
  ({
    "--d": typeof d === "number" ? `${d}s` : d,
    ...(dur ? { "--dur": `${dur}s` } : {}),
  }) as React.CSSProperties;

/** The diagrams' soft card: blush on white bands, white on blush bands. */
export const diagramCard = "rounded-xl border border-line bg-surface-alt/70 p-5 in-data-[tone=alt]:bg-surface md:p-7";

/** Small uppercase heading inside a diagram. */
export const diagramHeading = "font-sans text-[11px] font-semibold tracking-[0.14em] text-muted uppercase";
