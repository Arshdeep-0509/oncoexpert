import type { SignIcon as SignIconKey } from "@/content/pages/breast-cancer-faq";
import { at, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/* Simple, respectful line art on a 40 × 40 grid: an abstract breast outline and the change. */
const OUTLINE = "M6 9 C6 25 13 31 20 31 C27 31 34 25 34 9";
const paths: Record<SignIconKey, readonly string[]> = {
  lump: [OUTLINE, "M25 20.5 a3.5 3.5 0 1 0 0.01 0"],
  discharge: [
    OUTLINE,
    "M20 29.4 a1.6 1.6 0 1 0 0.01 0",
    "M26 32 C24.4 34.6 24.4 36.6 26 36.6 C27.6 36.6 27.6 34.6 26 32Z",
  ],
  shape: ["M6 9 C6 25 13 31 20 31 C27 31 34 25 34 9", "M9 11 C11 23 16 34 23 34 C31 34 33 23 32 13"],
  dimpling: [
    "M4 20 H13 C15 20 16 24.5 18.5 24.5 C21 24.5 21.5 20 24 20 C26 20 26.8 23 28.5 23 C30.2 23 31 20 33 20 H36",
    "M10 28.5 h0.01 M17 30 h0.01 M24 28.5 h0.01 M30 30 h0.01",
  ],
};

/** A sign's line icon: each stroke draws itself in turn (from `d` seconds). Decorative. */
export function SignIcon({ icon, d }: { icon: SignIconKey; d: number }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="size-12 overflow-visible">
      {paths[icon].map((p, i) => (
        <path
          key={p}
          d={p}
          pathLength={1}
          fill="none"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={fx.draw}
          style={{ stroke: i === 0 && icon !== "dimpling" ? "var(--muted)" : "var(--accent)", ...at(d + i * 0.4, 0.7) }}
        />
      ))}
    </svg>
  );
}
