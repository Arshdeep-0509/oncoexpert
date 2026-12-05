import { BlankPage, blankMetadata } from "../BlankPage";

const title = "Forum";

export const metadata = blankMetadata(title);

// Blank for now (Resources menu).
export default function ForumPage() {
  return <BlankPage title={title} />;
}
