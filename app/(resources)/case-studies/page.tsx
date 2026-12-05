import { BlankPage, blankMetadata } from "../BlankPage";

const title = "Case Studies";

export const metadata = blankMetadata(title);

// Blank for now (Resources menu).
export default function CaseStudiesPage() {
  return <BlankPage title={title} />;
}
