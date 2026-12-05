import Link from "next/link";
import { Info, Phone } from "lucide-react";
import { consult, reviewedOn } from "@/content/pages/breast-cancer-advancements";
import { site } from "@/content/site";
import { prefetchFor } from "@/lib/nav";
import { cn, focusRing } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsappIcon } from "@/components/ui/brand-icons";
import { AppointmentButton } from "@/components/shared/AppointmentButton";
import { DoctorPortrait } from "@/components/shared/DoctorPortrait";

const contactLink =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-surface px-5 font-semibold text-ink ring-1 ring-line hover:text-accent";

/** "3 December 2026" from "2026-12-03" (en-IN, the page's language). */
const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/**
 * #consult: the closing band. A calm disclaimer first (and "Last reviewed" once the doctor has
 * reviewed the page), then the blush band: the NEW heading, the breast page's EXISTING plan text, the
 * booking button (Consultation, "Advanced treatment options"), the phone and WhatsApp links, and a
 * compact card of the lead surgeon with his portrait (EXISTING text only).
 */
export function ConsultBand() {
  const c = consult;
  return (
    <Section id={c.id} tone="alt" aria-labelledby={`${c.id}-title`}>
      <Reveal>
        <div className="mx-auto max-w-[1000px] space-y-5">
          <div className="flex gap-3 rounded-lg border border-line bg-surface p-4 text-[15px] leading-relaxed text-text md:p-5">
            <Info className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
            <p>
              {c.disclaimer}
              {reviewedOn ? (
                <span className="mt-2 block text-sm text-muted">
                  {c.lastReviewed}: <time dateTime={reviewedOn}>{longDate(reviewedOn)}</time>
                </span>
              ) : null}
            </p>
          </div>

          <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-xl bg-surface-alt bg-(image:--grad-hero) p-6 ring-1 ring-line md:grid-cols-[minmax(0,1fr)_minmax(0,260px)] md:p-10">
            <div>
              <h2 id={`${c.id}-title`} className="heading-2 text-ink">
                {c.title}
              </h2>
              <p className="mt-4 measure text-base leading-relaxed text-text md:text-lg">{c.body}</p>
              <div className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
                <AppointmentButton
                  label={c.cta.label}
                  service={c.cta.service}
                  note={c.cta.note}
                  cta={c.cta.cta}
                  arrow
                  fullWidthOnMobile
                />
                <a href={site.contact.phoneHref} className={cn(contactLink, "tabular-nums", focusRing)}>
                  <Phone className="size-[18px] text-accent" strokeWidth={1.75} aria-hidden="true" />
                  {site.contact.phoneDisplay}
                </a>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(contactLink, focusRing)}
                >
                  <WhatsappIcon className="size-[18px] text-whatsapp" aria-hidden="true" />
                  {site.actionBar.whatsapp}
                  <span className="sr-only"> {site.a11y.newTab}</span>
                </a>
              </div>
            </div>

            {/* The lead surgeon (EXISTING: label, name, portrait; the name links to his profile) */}
            <div className="rounded-xl bg-surface/80 p-4 text-center ring-1 ring-line">
              <DoctorPortrait
                image={c.surgeon.image}
                glowClassName="bg-accent-glow/40"
                className="max-w-[180px]"
                sizes="180px"
              />
              <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-muted">{c.surgeon.label}</p>
              <p className="mt-1 font-display text-xl text-ink">
                <Link
                  href={c.surgeon.profile.href}
                  prefetch={prefetchFor(c.surgeon.profile.href)}
                  data-cta="breast-adv:consult:profile"
                  className={cn("hover:text-accent", focusRing)}
                >
                  {c.surgeon.name}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
