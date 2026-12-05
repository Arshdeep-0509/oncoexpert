"use client";

import * as React from "react";

type RiskHighlightValue = {
  /** The factor shown as highlighted: the hovered / focused one, else the tapped (pinned) one. */
  shown: number | null;
  pinned: number | null;
  /** Hover or focus (null on leave / blur). */
  preview: (i: number | null) => void;
  /** Tap or click: pin, or unpin when it is already pinned. */
  toggle: (i: number) => void;
};

const RiskHighlightContext = React.createContext<RiskHighlightValue | null>(null);

/**
 * Pairs Q1's risk-factor bullets with the diagram's nodes (by index): hovering, focusing or tapping
 * either highlights both. Wraps the whole question block (text column and diagram).
 */
export function RiskHighlight({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = React.useState<number | null>(null);
  const [pinned, setPinned] = React.useState<number | null>(null);
  const value = React.useMemo<RiskHighlightValue>(
    () => ({
      shown: hovered ?? pinned,
      pinned,
      preview: setHovered,
      toggle: (i) => setPinned((p) => (p === i ? null : i)),
    }),
    [hovered, pinned],
  );
  return <RiskHighlightContext.Provider value={value}>{children}</RiskHighlightContext.Provider>;
}

/** The shared highlight; a no-op outside <RiskHighlight>. */
export function useRiskHighlight(): RiskHighlightValue {
  return React.useContext(RiskHighlightContext) ?? { shown: null, pinned: null, preview: () => {}, toggle: () => {} };
}

/** The id of bullet `i` of a question's linked list (the nodes point at it with aria-describedby). */
export const riskBulletId = (questionId: string, i: number) => `${questionId}-factor-${i + 1}`;
