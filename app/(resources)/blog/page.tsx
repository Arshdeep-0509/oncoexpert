import { BlankPage, blankMetadata } from "../BlankPage";

const title = "Blog";

export const metadata = blankMetadata(title);

// Blank for now (Resources menu).
export default function BlogPage() {
  return <BlankPage title={title} />;
}
