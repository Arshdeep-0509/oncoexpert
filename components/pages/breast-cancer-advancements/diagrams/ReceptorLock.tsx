/*
 * The estrogen receptor drawn as a small lock sitting in the cell membrane, centred on (0, 0) of its
 * <g transform>. Normal: a square body and a closed shackle. Mutated (ESR1): the body's top tilts
 * and the shackle lifts, a changed shape. Split into four parts so the degrade diagram can break it.
 */
export const LOCK_PARTS = {
  normal: {
    shackleL: "M-8 -2 V-9 a8 8 0 0 1 8 -8",
    shackleR: "M0 -17 a8 8 0 0 1 8 8 V-2",
    bodyL: "M-14 -2 H0 V18 H-11 a3 3 0 0 1 -3 -3 Z",
    bodyR: "M0 -2 H14 V15 a3 3 0 0 1 -3 3 H0 Z",
  },
  mutated: {
    shackleL: "M-8 -4 V-13 a8 8 0 0 1 8 -8",
    shackleR: "M0 -21 a8 8 0 0 1 8 8 V-8",
    bodyL: "M-14 0 L0 -2 V18 H-11 a3 3 0 0 1 -3 -3 Z",
    bodyR: "M0 -2 L14 -5 V15 a3 3 0 0 1 -3 3 H0 Z",
  },
} as const;

export type LockShape = keyof typeof LOCK_PARTS;

/** The whole lock, quiet (muted) or switched on (the section's accent). Decorative. */
export function ReceptorLock({ shape, on }: { shape: LockShape; on: boolean }) {
  const p = LOCK_PARTS[shape];
  const stroke = on ? "var(--sec-accent)" : "var(--muted)";
  const fill = on ? "var(--sec-accent-soft)" : "var(--surface)";
  return (
    <g strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
      <path d={`${p.shackleL} ${p.shackleR}`} fill="none" style={{ stroke }} />
      <path d={p.bodyL} style={{ fill, stroke }} />
      <path d={p.bodyR} style={{ fill, stroke }} />
    </g>
  );
}
