import { BlankPage, blankMetadata } from "../BlankPage";

const title = "Events";

export const metadata = blankMetadata(title);

// Blank for now (Resources menu).
export default function EventsPage() {
  return <BlankPage title={title} />;
}
