/**
 * The page's two-column grid (TOC rail + reading column), shared by the rail layer and every
 * section so the rail's column lines up with the sections' empty first column. Phones and
 * tablets: one column (the TOC is the sticky "On this page" bar).
 */
export const faqGrid = "lg:grid lg:grid-cols-[240px_minmax(0,760px)] lg:justify-center lg:gap-x-16 xl:gap-x-24";

/** The reading column (about 760px). */
export const faqMain = "lg:col-start-2";

/** The rail column. */
export const faqRail = "lg:col-start-1";

/**
 * On the wrapper around the sections: anchors stop below the header and, under lg, below the
 * sticky "On this page" bar too (64px header + 56px bar + 16px gap).
 */
export const faqAnchors = "[&_[id]]:scroll-mt-[136px] lg:[&_[id]]:scroll-mt-24";
