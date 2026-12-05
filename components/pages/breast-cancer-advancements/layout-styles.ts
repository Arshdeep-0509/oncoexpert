/**
 * The page's lg+ grid: the TOC rail and the main column, shared by the rail layer and every section
 * so they line up. Text stays in a ~760px reading measure (`advText`); diagrams may use the whole
 * main column (`advWide`: up to ~960px at 1440, the most the 1240px container leaves beside the
 * rail). Phones and tablets: one column (the TOC is the sticky "On this page" bar).
 */
export const advGrid = "lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-x-14";

/** The main column. */
export const advMain = "lg:col-start-2";

/** The rail column. */
export const advRail = "lg:col-start-1";

/** Text inside the main column: the reading measure. */
export const advText = "max-w-[760px]";

/** A diagram that breaks out of the reading measure (the full main column, up to 1100px). */
export const advWide = "max-w-[1100px]";

/** On the wrapper around the sections: anchors stop below the header and the phone bar. */
export const advAnchors = "[&_[id]]:scroll-mt-[136px] lg:[&_[id]]:scroll-mt-24";
