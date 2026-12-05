import { analyticsPage, counts, hero } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { tocIcons } from "@/components/shared/page-toc/toc-icons";
import { ShiftDiagram } from "@/components/pages/breast-cancer-advancements/ShiftDiagram";
import { at, styles } from "@/components/pages/breast-cancer-advancements/hero-styles";
import "@/components/pages/breast-cancer-advancements/hero.css";

/** The H1 with its emphasised part (CLIENT text, split, never retyped). */
function Headline() {
  const start = hero.h1.indexOf(hero.emphasis);
  if (start === -1) return hero.h1;
  return (
    <>
      {hero.h1.slice(0, start)}
      <span className={styles.gradientText}>{hero.emphasis}</span>
      {hero.h1.slice(start + hero.emphasis.length)}
    </>
  );
}

/** "5 advancements · 3 subtypes compared", from the data (a part with no data yet is left out). */
function StatLine() {
  const s = hero.stats;
  const parts = [
    counts.advancements > 0
      ? { n: counts.advancements, label: counts.advancements === 1 ? s.advancement : s.advancements }
      : null,
    counts.subtypes > 0 ? { n: counts.subtypes, label: counts.subtypes === 1 ? s.subtype : s.subtypes } : null,
  ].filter((p) => p !== null);
  if (!parts.length) return null;
  return (
    <p className={cn("mt-6 flex items-center gap-3 text-sm text-muted", styles.step, styles.fadeUp)} style={at(1.2)}>
      <span aria-hidden="true" className="h-px w-8 rounded-full bg-(image:--grad-accent)" />
      <span>
        {parts.map((p, i) => (
          <span key={p.label}>
            {i > 0 ? <span aria-hidden="true">{` ${s.separator} `}</span> : null}
            <span className="font-semibold text-ink tabular-nums">{p.n}</span> {p.label}
          </span>
        ))}
      </span>
    </p>
  );
}

/**
 * #hero: breadcrumb, the H1 (Fraunces; "latest advancements" in the breast hero's italic rose
 * gradient), the speakable intro (both painted at once: one of them is the LCP element), the
 * signature "shift" diagram, four breakthrough chips that pop in and jump to their sections, and
 * the computed stat line. On the breast hero's blush gradient.
 */
export function AdvancementsHero() {
  return (
    <section
      id="hero"
      data-tone="hero"
      aria-labelledby="hero-title"
      className={cn(styles.hero, "relative isolate overflow-hidden bg-surface-alt bg-(image:--grad-hero)")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] -right-[20%] -z-10 size-[90vw] max-h-[720px] max-w-[720px] rounded-full bg-[radial-gradient(closest-side,var(--petal),transparent)] opacity-50 lg:-right-[6%]"
      />

      <Container className="relative pt-[calc(var(--header-h)+20px)] pb-14 md:pt-[calc(var(--header-h)+40px)] md:pb-20 lg:pt-[calc(var(--header-h)+56px)] lg:pb-24">
        <Breadcrumb label={hero.a11y.breadcrumb} items={hero.breadcrumb} structuredData={false} />

        <div className="max-w-[48rem]">
          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2rem,8vw,2.5rem)] leading-[1.08] tracking-[-0.02em] [overflow-wrap:normal] [hyphens:manual] text-ink md:mt-8 md:text-[clamp(2.6rem,5.4vw,3.5rem)] lg:text-[3.6rem]"
          >
            <Headline />
          </h1>
          <p data-speakable className="mt-5 measure text-base leading-relaxed text-muted md:mt-6 md:text-lg">
            {hero.intro}
          </p>
        </div>

        <div className="mt-10 md:mt-12 lg:max-w-[1000px]">
          <ShiftDiagram />
        </div>

        {/* The breakthroughs: one chip per section */}
        <ul
          aria-label={hero.a11y.chips}
          className="-mx-(--gutter) mt-10 no-scrollbar flex gap-2 overflow-x-auto px-(--gutter) pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {hero.chips.map((c, i) => {
            const Icon = tocIcons[c.icon];
            return (
              <li key={c.target} className={cn("shrink-0", styles.step, styles.pop)} style={at(0.25 + i * 0.12)}>
                <a
                  href={`#${c.target}`}
                  data-cta={`${analyticsPage}:hero:chip-${c.target}`}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-pill border border-line bg-white/80 px-4 text-sm font-semibold text-ink shadow-soft-sm transition-[translate,border-color,color,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-soft"
                >
                  <Icon className="size-4 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  {c.label}
                </a>
              </li>
            );
          })}
        </ul>

        <StatLine />

        {/* Pins --intro and marks the hero paused / off-screen (hidden while site.heroPauseButton is false) */}
        <div className="absolute right-(--gutter) bottom-5">
          <MotionToggle hero pause={hero.a11y.pause} play={hero.a11y.play} />
        </div>
      </Container>
    </section>
  );
}
