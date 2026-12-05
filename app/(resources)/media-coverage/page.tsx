import { BlankPage, blankMetadata } from "../BlankPage";

const title = "Media Coverage";

export const metadata = blankMetadata(title);

// Blank for now (Resources menu).
export default function MediaCoveragePage() {
  return <BlankPage title={title} />;
}
