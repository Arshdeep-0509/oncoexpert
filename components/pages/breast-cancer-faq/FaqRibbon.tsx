import { cn } from "@/lib/utils";
import { at, styles } from "@/components/pages/breast-cancer-faq/faq-styles";

/*
 * Awareness-ribbon line art (lucide's "ribbon", ISC licence), drawn large and thin: the outline,
 * then the loop and the fold lines, each a path with pathLength 1 so stroke-dashoffset draws it.
 */
const OUTLINE =
  "M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z";
const DETAILS = [
  "M6.243 9.016a7 7 0 0 1 11.507-.009",
  "M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22",
  "M9.35 14.53 12 11.22",
  "m12 18 2.57-3.5",
];

/**
 * The hero's motif: a pink-ribbon outline that draws itself after the intro, then drifts faintly
 * (18s loop, paused by the hero's MotionToggle and off-screen). Decorative; reduced motion shows
 * it drawn and still (faq.css).
 */
export function FaqRibbon({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)}>
      <div className={cn("size-full", styles.drift)}>
        <svg viewBox="5 1 14 22" className={cn("size-full", styles.ribbon)}>
          {/* A soft, wide echo of the outline behind the line */}
          <path
            d={OUTLINE}
            pathLength={1}
            className={styles.ribbonLine}
            style={{ ...at(0.2), stroke: "var(--petal)", strokeWidth: 0.8, strokeOpacity: 0.35 }}
          />
          <path
            d={OUTLINE}
            pathLength={1}
            className={styles.ribbonLine}
            style={{ ...at(0.3), stroke: "var(--accent)", strokeWidth: 0.11, strokeOpacity: 0.6 }}
          />
          {DETAILS.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength={1}
              className={styles.ribbonLine}
              style={{ ...at(1.3 + i * 0.25), stroke: "var(--accent)", strokeWidth: 0.09, strokeOpacity: 0.45 }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
