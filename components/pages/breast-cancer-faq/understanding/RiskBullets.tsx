"use client";

import { cn } from "@/lib/utils";
import { riskBulletId, useRiskHighlight } from "@/components/pages/breast-cancer-faq/understanding/RiskHighlight";

/**
 * Q1's risk-factor bullets, paired with the diagram's nodes: pointing at one (or tapping it) lights
 * it and its node. The highlight is a tint that fades in (opacity) and the dot grows (scale).
 * Keyboard users reach the same pairing through the nodes, which are buttons.
 */
export function RiskBullets({ items, questionId }: { items: readonly string[]; questionId: string }) {
  const { shown, preview, toggle } = useRiskHighlight();
  return (
    <ul className="space-y-1">
      {items.map((item, i) => {
        const on = shown === i;
        return (
          <li
            key={item}
            id={riskBulletId(questionId, i)}
            data-active={on ? "" : undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && preview(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && preview(null)}
            onClick={() => toggle(i)}
            className="group/bullet relative isolate -mx-3 flex cursor-pointer gap-3 rounded-md px-3 py-1.5 select-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 rounded-md bg-accent-soft opacity-0 transition-opacity duration-300 group-data-active/bullet:opacity-100"
            />
            <span
              aria-hidden="true"
              className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 ease-out-expo group-data-active/bullet:scale-[1.8]"
            />
            <span className={cn(on && "text-ink")}>{item}</span>
          </li>
        );
      })}
    </ul>
  );
}
