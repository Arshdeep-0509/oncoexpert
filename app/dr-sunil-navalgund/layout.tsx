import { SiteShell } from "@/components/layout/SiteShell";
import { defaultAppointmentService } from "@/content/pages/about-us";

export default function AboutUsLayout({ children }: LayoutProps<"/dr-sunil-navalgund">) {
  return (
    <SiteShell
      theme="care"
      headerVariant="light"
      heroTone="dark"
      activeHref="/dr-sunil-navalgund/"
      defaultService={defaultAppointmentService}
    >
      {children}
    </SiteShell>
  );
}
