import Link from "next/link";
import { ArrowRight, Cpu, MapPin, Phone, Sparkles, type LucideIcon } from "lucide-react";
import { oncoxpertSection, type OncoxpertOptionIcon } from "@/content/pages/breast-cancer-faq";
import { site } from "@/content/site";
import { cn, focusRing } from "@/lib/utils";
import { prefetchFor } from "@/lib/nav";
import { Reveal } from "@/components/ui/Reveal";
import { InView } from "@/components/ui/InView";
import { AppointmentButton } from "@/components/shared/AppointmentButton";
import { DoctorPortrait } from "@/components/shared/DoctorPortrait";
import { WhatsappIcon } from "@/components/ui/brand-icons";
import { treatmentIcons } from "@/components/pages/breast-cancer/treatment-icons";
import { HeadingLink } from "@/components/pages/breast-cancer-faq/HeadingLink";
import { TumorBoard } from "@/components/pages/breast-cancer-faq/oncoxpert/TumorBoard";
import { at, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

const optionIcons: Record<OncoxpertOptionIcon, LucideIcon> = {
  ...treatmentIcons,
  reconstruction: Sparkles,
  robotic: Cpu,
};

const h3 = "font-display text-[1.4rem] leading-snug text-ink md:text-[1.65rem]";

/** An H3 with its self-link (as the questions have) and the short rose rule under it. */
function SubHeading({ id, title }: { id: string; title: string }) {
  return (
    <>
      <div className="group/h flex items-start gap-1">
        <h3 id={`${id}-title`} className={h3}>
          {title}
        </h3>
        <HeadingLink id={id} className="mt-0.5" />
      </div>
      <span aria-hidden="true" className="mt-4 mb-5 block h-0.5 w-10 rounded-full bg-(image:--grad-accent)" />
    </>
  );
}

const block = (first: boolean) => cn(!first && "border-t border-line pt-12 md:pt-16");

/**
 * 5 · #oncoxpert body. PENDING DOCTOR: final copy. Until then every sentence here is imported from
 * the breast page's EXISTING / DOCTOR text (content/pages/breast-cancer-faq.ts → oncoxpertSection);
 * only the sub-headings are NEW. Four H3 blocks: the treatment approach (with the tumor board),
 * the surgeon, the treatment options (links to the breast page and /robotic-surgery/), and the
 * consultation band.
 */
export function OncoxpertSection() {
  const { approach, expertise, options, consultation, a11y } = oncoxpertSection;

  return (
    <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
      {/* 1 · Treatment approach */}
      <article id={approach.id} aria-labelledby={`${approach.id}-title`} className={block(true)}>
        <div className="grid gap-8 xl:grid-cols-2 xl:items-start xl:gap-10">
          <Reveal>
            <SubHeading id={approach.id} title={approach.title} />
            <div className="space-y-4 text-base leading-relaxed text-text">
              {approach.sentences.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <TumorBoard />
          </Reveal>
        </div>
      </article>

      {/* 2 · The surgeon */}
      <article id={expertise.id} aria-labelledby={`${expertise.id}-title`} className={block(false)}>
        <Reveal>
          <SubHeading id={expertise.id} title={expertise.title} />
        </Reveal>
        <InView
          className={cn(
            fx.stage,
            "grid items-center gap-7 overflow-hidden rounded-xl border border-line bg-surface-alt/60 p-5 md:grid-cols-[minmax(0,240px)_1fr] md:p-7",
          )}
          threshold={0.3}
        >
          <DoctorPortrait
            image={expertise.image}
            glowClassName="bg-accent-glow/40"
            className="max-w-[240px]"
            sizes="240px"
          />
          <div>
            <p className="font-display text-2xl leading-tight text-ink">
              <Link
                href={expertise.profile.href}
                prefetch={prefetchFor(expertise.profile.href)}
                data-cta="breast-faq:oncoxpert:profile"
                className="hover:text-accent"
              >
                {expertise.name}
              </Link>
            </p>
            <p className="mt-1 text-sm font-semibold text-accent">{expertise.role}</p>
            <p className="mt-4 text-base leading-relaxed text-text">{expertise.bio}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {expertise.chips.map((c, i) => (
                <li
                  key={c}
                  className={cn(
                    "rounded-pill bg-surface px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-line",
                    fx.fade,
                  )}
                  style={at(0.3 + i * 0.15)}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </InView>
      </article>

      {/* 3 · Treatment options */}
      <article id={options.id} aria-labelledby={`${options.id}-title`} className={block(false)}>
        <Reveal>
          <SubHeading id={options.id} title={options.title} />
        </Reveal>
        <Reveal as="ul" stagger className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {options.tiles.map((t) => {
            const Icon = optionIcons[t.key];
            return (
              <Link
                key={t.key}
                href={t.href}
                prefetch={prefetchFor(t.href)}
                data-cta={`breast-faq:oncoxpert:option-${t.key}`}
                className={cn(
                  "group flex h-full min-h-28 flex-col justify-between gap-3 rounded-lg border border-line bg-surface p-4 shadow-soft-sm transition-[translate,border-color,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:border-accent/40 hover:shadow-soft md:p-5",
                  focusRing,
                )}
              >
                <span className="grid size-10 place-items-center rounded-[12px] bg-accent-soft text-accent">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="flex items-end justify-between gap-2 text-sm leading-snug font-semibold text-ink md:text-[15px]">
                  {t.label}
                  <ArrowRight
                    className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </Reveal>
      </article>

      {/* 4 · Consultation band */}
      <article id={consultation.id} aria-labelledby={`${consultation.id}-title`} className={block(false)}>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-xl bg-surface-alt bg-(image:--grad-hero) p-6 ring-1 ring-line md:p-10">
            <div className="group/h flex items-start gap-1">
              <h3
                id={`${consultation.id}-title`}
                className="font-display text-[1.6rem] leading-tight text-ink md:text-[2rem]"
              >
                {consultation.title}
              </h3>
              <HeadingLink id={consultation.id} className="mt-1" />
            </div>
            <p className="mt-3 measure text-base leading-relaxed text-text md:text-lg">{consultation.body}</p>
            <div className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
              <AppointmentButton
                label={consultation.cta.label}
                service={consultation.cta.service}
                cta={consultation.cta.cta}
                arrow
                fullWidthOnMobile
              />
              <a
                href={site.contact.phoneHref}
                className={cn(
                  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-surface px-5 font-semibold text-ink tabular-nums ring-1 ring-line hover:text-accent",
                  focusRing,
                )}
              >
                <Phone className="size-[18px] text-accent" strokeWidth={1.75} aria-hidden="true" />
                {site.contact.phoneDisplay}
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-surface px-5 font-semibold text-ink ring-1 ring-line hover:text-accent",
                  focusRing,
                )}
              >
                <WhatsappIcon className="size-[18px] text-whatsapp" aria-hidden="true" />
                {site.actionBar.whatsapp}
                <span className="sr-only"> {site.a11y.newTab}</span>
              </a>
            </div>
            <ul aria-label={a11y.clinics} className="mt-7 grid gap-1 border-t border-line pt-5 sm:grid-cols-3">
              {site.locations.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
                  >
                    <MapPin className="size-4 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                    {l.name}, {l.area}
                    <span className="sr-only"> {site.a11y.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
