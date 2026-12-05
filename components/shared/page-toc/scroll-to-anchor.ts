import { getLenis } from "@/lib/lenis";

/**
 * Scrolls to #id the way an anchor link would: Lenis when it runs (it subtracts the target's
 * scroll-margin-top itself), otherwise the window, smooth unless reduced motion is set. Used where
 * a native jump is not possible (links in the sheet, which close it first).
 */
export function scrollToAnchor(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el);
  } else {
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - margin;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }
  history.replaceState(null, "", `#${id}`);
}
