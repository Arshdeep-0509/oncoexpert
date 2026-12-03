import type * as React from "react";
import { Stethoscope, TrendingUp } from "lucide-react";
import { hormoneCompare } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

const half = "flex flex-col gap-4 rounded-lg bg-surface p-5 ring-1 ring-line in-data-[tone=alt]:bg-surface-alt md:p-6";
const tag = "rounded-pill bg-surface-alt px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-line";
const vars = (v: Record<string, string>) => v as React.CSSProperties;

/** Tamoxifen: a molecule slides into the receptor's cup and blocks it. */
function BlockGlyph() {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" className="h-10 w-16 overflow-visible">
      <path
        d="M36 8 v14 a8 8 0 0 0 16 0 v-14"
        fill="none"
        strokeWidth={2.5}
        strokeLinecap="round"
        style={{ stroke: "var(--accent)" }}
      />
      <path d="M44 30 v8" strokeWidth={2.5} strokeLinecap="round" style={{ stroke: "var(--accent)" }} />
      <g className={fx.dock} style={{ ...at(0.9), ...vars({ "--from-x": "-34px", "--from-y": "0px" }) }}>
        <circle cx="44" cy="18" r="6.5" style={{ fill: "var(--ink)" }} />
      </g>
    </svg>
  );
}

/** Aromatase inhibitors: the tap's handle turns down and the flow thins. */
function TapGlyph() {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" className="h-10 w-16 overflow-visible">
      <g fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--accent)" }}>
        <path d="M8 14 h30 a6 6 0 0 1 6 6 v4" />
        <path d="M24 14 v-5" />
      </g>
      <g
        className={fx.settle}
        style={{
          transformBox: "view-box",
          transformOrigin: "24px 8px",
          ...at(1.2),
          ...vars({ "--from": "0deg", "--rest": "-90deg" }),
        }}
      >
        <path d="M16 8 h16" strokeWidth={3} strokeLinecap="round" style={{ stroke: "var(--ink)" }} />
      </g>
      {/* The flow: three drops, two of which fade as the tap turns down */}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx="44"
          cy={30 + i * 4.5}
          r={1.8}
          className={i > 0 ? fx.dim : undefined}
          style={{ fill: "var(--accent)", ...at(1.6 + i * 0.15), ...vars({ "--to": "0.12" }) }}
        />
      ))}
    </svg>
  );
}

/**
 * Q10 "Two different therapies": a split card, each half sliding in from its own side, a "vs" seal
 * between them (a pill divider when they stack on phones). Left: menopausal HRT (estrogen +
 * progestogen, a risk arrow nudging up, what the risk depends on). Right: hormone therapy for breast
 * cancer (tamoxifen blocks a receptor, aromatase inhibitors turn a hormone tap down). Footer: the
 * answer's last sentence as a doctor-consult note. A hidden table carries the comparison.
 */
export function HormoneCompare({ note }: { note: string | undefined }) {
  const h = hormoneCompare;
  return (
    <InView className={cn(fx.stage, diagramCard, "@container space-y-4")} threshold={0.3}>
      <div
        aria-hidden="true"
        className="grid gap-3 @2xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @2xl:items-stretch"
      >
        {/* Hormone replacement therapy */}
        <section className={cn(half, fx.dock)} style={{ ...at(0.1), ...vars({ "--from-x": "-40px" }) }}>
          <h4 className={diagramHeading}>{h.hrt.title}</h4>
          <div className="flex items-center gap-2">
            {h.hrt.hormones.map((name, i) => (
              <span key={name} className="contents">
                {i > 0 ? <span className="font-display text-lg text-muted">+</span> : null}
                <span className="rounded-pill bg-petal/50 px-3 py-1.5 text-sm font-semibold text-ink">{name}</span>
              </span>
            ))}
          </div>
          <p className="flex items-center gap-3 text-sm font-semibold text-ink">
            <span
              className={cn("grid size-9 place-items-center rounded-full bg-accent-soft text-accent", fx.rise)}
              style={at(0.9)}
            >
              <TrendingUp className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            {h.hrt.risk}
          </p>
          <ul className="mt-auto flex flex-wrap gap-2">
            {h.hrt.tags.map((t) => (
              <li key={t} className={tag}>
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* The seal: a round "vs" between the halves; a pill divider when they stack */}
        <div className={cn("flex items-center justify-center", fx.pop)} style={at(0.6)}>
          <span className="h-px flex-1 bg-line @2xl:hidden" />
          <span className="mx-3 grid min-h-8 min-w-12 place-items-center rounded-pill bg-ink px-3 font-display text-sm text-white italic @2xl:mx-0 @2xl:size-12 @2xl:rounded-full">
            {h.vs}
          </span>
          <span className="h-px flex-1 bg-line @2xl:hidden" />
        </div>

        {/* Hormone therapy for breast cancer */}
        <section className={cn(half, fx.dock)} style={{ ...at(0.25), ...vars({ "--from-x": "40px" }) }}>
          <h4 className={diagramHeading}>{h.treatment.title}</h4>
          <ul className="space-y-3">
            {h.treatment.medicines.map((m) => (
              <li key={m.key} className="flex items-center gap-3">
                <span className="grid h-12 w-[4.5rem] shrink-0 place-items-center rounded-md bg-accent-soft/60">
                  {m.key === "tamoxifen" ? <BlockGlyph /> : <TapGlyph />}
                </span>
                <span className="text-sm leading-snug">
                  <span className="block font-semibold text-ink">{m.label}</span>
                  <span className="text-muted">{m.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-auto">
            <span className={cn(tag, "inline-block bg-(--reassure-soft) text-(--reassure) ring-0")}>
              {h.treatment.tag}
            </span>
          </p>
        </section>
      </div>

      {/* The comparison, as a table, for screen readers */}
      <div className="sr-only">
        <table>
          <caption>{h.table.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{h.table.corner}</th>
              <th scope="col">{h.hrt.title}</th>
              <th scope="col">{h.treatment.title}</th>
            </tr>
          </thead>
          <tbody>
            {h.table.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.hrt}</td>
                <td>{r.treatment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note ? (
        <p
          className={cn(
            "flex items-start gap-3 rounded-lg bg-surface p-4 text-[15px] leading-relaxed text-text ring-1 ring-line in-data-[tone=alt]:bg-surface-alt",
            fx.rise,
          )}
          style={at(1.8)}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
            <Stethoscope className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="pt-1.5">{note}</span>
        </p>
      ) : null}
    </InView>
  );
}
