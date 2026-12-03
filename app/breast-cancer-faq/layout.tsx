import { SiteShell } from "@/components/layout/SiteShell";
import { defaultAppointmentService } from "@/content/pages/breast-cancer";

// The breast page's shell: same theme, and its menu item stays marked (this page extends it).
export default function BreastCancerFaqLayout({ children }: LayoutProps<"/breast-cancer-faq">) {
  return (
    <SiteShell
      theme="breast"
      headerVariant="light"
      activeHref="/breast-cancer-hospital-bangalore/"
      defaultService={defaultAppointmentService}
    >
      {children}
    </SiteShell>
  );
}
