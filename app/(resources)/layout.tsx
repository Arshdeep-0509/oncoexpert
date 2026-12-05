import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";

/** The Resources menu's pages (blank placeholders for now): the shared light header and footer. */
export default function ResourcesLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell theme="care" headerVariant="light" heroTone="light" defaultService="Consultation">
      {children}
    </SiteShell>
  );
}
