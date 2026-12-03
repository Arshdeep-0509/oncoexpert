import { analyticsPage, counts, hero, topics } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FaqRibbon } from "@/components/pages/breast-cancer-faq/FaqRibbon";
import { topicIcons } from "@/components/pages/breast-cancer-faq/topic-icons";
import { at, styles } from "@/components/pages/breast-cancer-faq/faq-styles";
import "@/components/pages/breast-cancer-faq/faq.css";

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

/** "12 questions answered · 5 topics", from the data. The questions part waits for steps 2–5. */
function StatLine() {
  const s = hero.stats;
  const parts = [
    counts.questions > 0 ? { n: counts.questions, label: counts.questions === 1 ? s.question : s.questions } : null,
    { n: counts.topics, label: counts.topics === 1 ? s.topic : s.topics },
  ].filter((p) => p !== null);
  return (
    <p className={cn(styles.step, styles.fadeUp, "mt-7 flex items-center gap-3 text-sm text-muted")} style={at(0.75)}>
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
 * #hero: breadcrumb, the H1 (Fraunces; "Frequently Asked Questions" in the breast hero's italic
 * rose gradient), the speakable intro, one chip per topic (anchor links) and the stat line, on the
 * breast hero's blush gradient with a ribbon outline that draws itself. No photo: the H1 is the LCP
 * element, so it is painted at once (never faded in).
 */
export function FaqHero() {
  return (
    <section
      id="hero"
      data-tone="hero"
      aria-labelledby="hero-title"
      className={cn(styles.hero, "relative isolate overflow-hidden bg-surface-alt bg-(image:--grad-hero)")}
    >
      {/* A soft petal light behind the ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] -right-[20%] -z-10 size-[90vw] max-h-[720px] max-w-[720px] rounded-full bg-[radial-gradient(closest-side,var(--petal),transparent)] opacity-50 lg:-right-[6%]"
      />
      <FaqRibbon className="absolute top-[calc(var(--header-h)+8px)] -right-6 -z-10 h-[200px] w-[128px] opacity-60 md:top-[calc(var(--header-h)+24px)] md:right-[4%] md:h-[300px] md:w-[190px] md:opacity-40 lg:top-1/2 lg:right-[max(4%,calc((100vw-1240px)/2))] lg:h-[400px] lg:w-[255px] lg:-translate-y-1/2 xl:opacity-100" />

      <Container className="relative pt-[calc(var(--header-h)+20px)] pb-14 md:pt-[calc(var(--header-h)+40px)] md:pb-20 lg:pt-[calc(var(--header-h)+64px)] lg:pb-24">
        <div className={cn(styles.step, styles.fadeUp)} style={at(0.05)}>
          <Breadcrumb label={hero.a11y.breadcrumb} items={hero.breadcrumb} structuredData={false} />
        </div>

        <div className="max-w-[46rem] lg:max-w-[50rem]">
          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2rem,8vw,2.5rem)] leading-[1.08] tracking-[-0.02em] [overflow-wrap:normal] [hyphens:manual] text-ink md:mt-8 md:text-[clamp(2.6rem,5.4vw,3.5rem)] lg:text-[3.6rem]"
          >
            <Headline />
          </h1>

          {/* Painted at once, like the H1: either can be the LCP element on a phone */}
          <p data-speakable className="mt-5 measure text-base leading-relaxed text-muted md:mt-6 md:text-lg">
            {hero.intro}
          </p>
        </div>

        {/* Topic chips: one per H2 */}
        <ul
          aria-label={hero.a11y.chips}
          className="-mx-(--gutter) mt-8 no-scrollbar flex gap-2 overflow-x-auto px-(--gutter) pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {topics.map((t, i) => {
            const Icon = topicIcons[t.icon];
            return (
              <li key={t.id} className={cn("shrink-0", styles.step, styles.fadeUp)} style={at(0.35 + i * 0.06)}>
                <a
                  href={`#${t.id}`}
                  data-cta={`${analyticsPage}:hero:topic-${t.id}`}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-pill border border-line bg-white/80 px-4 text-sm font-semibold text-ink shadow-soft-sm transition-[translate,border-color,color,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-soft"
                >
                  <Icon className="size-4 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  {t.chip}
                </a>
              </li>
            );
          })}
        </ul>

        <StatLine />

        {/* Pins --intro and sets data-paused / data-offscreen for the ribbon's drift (hidden while
            site.heroPauseButton is false; still mounted) */}
        <div className="absolute right-(--gutter) bottom-5">
          <MotionToggle hero pause={hero.a11y.pause} play={hero.a11y.play} />
        </div>
      </Container>
    </section>
  );
}
