// /breast-cancer-treatment-advancements/ audit of the BUILT page (run `npm run build` first).
// Usage: npm run audit:advancements
// 1. Every CLIENT string, read from content/pages/breast-cancer-advancements.ts (through jiti), must
//    appear verbatim in the rendered text (H1, intro, the 5 section titles, both leads, all 10
//    sub-point titles and texts, the table's headers and rows, the 3 explore cards).
// 2. The original brief's strings, copied here on purpose (not imported), must appear too: that
//    proves nothing was left out of the content file.
// 3. One H1, no skipped heading level; one JSON-LD @graph (MedicalWebPage, Article with the H1 as
//    headline, BreadcrumbList; no FAQPage) whose @ids resolve; title <= 60 characters, description
//    150-160; canonical; sitemap and llms.txt list the page. Exit code 1 on any failure.
import fs from "node:fs";
import path from "node:path";
import { createJiti } from "jiti";

const root = path.resolve(import.meta.dirname, "..");
const jiti = createJiti(import.meta.url, { alias: { "@": root } });
const c = await jiti.import(path.join(root, "content/pages/breast-cancer-advancements.ts"));

const built = (f) => fs.readFileSync(path.join(root, ".next/server/app", f), "utf8");
const html = built("breast-cancer-treatment-advancements.html");

const failures = [];
const ok = (cond, msg) => (cond ? console.log(`  ok    ${msg}`) : (failures.push(msg), console.log(`  FAIL  ${msg}`)));

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const strip = (s) =>
  decode(
    s
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<\/?(span|em|strong|a|b|i|time)\b[^>]*>/g, "")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
/** The page's visible text: no scripts or styles. */
const text = strip(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " "));
const plain = (t) =>
  typeof t === "string" ? t : t.map((p) => (typeof p === "string" ? p : (p.em ?? p.drug))).join("");

/* ------------------------------------------------------------------ */
console.log("\n1 · CLIENT strings from the content file");
const fromContent = [
  ["H1", c.hero.h1],
  ["intro", c.hero.intro],
  ...c.toc.slice(0, 5).map((t) => ["section title", t.title]),
  ...c.advancements.filter((a) => a.lead).map((a) => ["lead", plain(a.lead)]),
  ...c.advancements.flatMap((a) =>
    a.insights.flatMap((i) => [
      ["sub-point title", i.title],
      ["sub-point text", plain(i.text)],
    ]),
  ),
  ...c.bySubtype.headers.map((h) => ["table header", h]),
  ...c.bySubtype.rows.flatMap((r) => [
    ["table row", r.label],
    ["table cell", r.items.map((i) => plain(i.text)).join("; ")],
  ]),
  ...c.explore.links.flatMap((l) => [
    ["explore title", l.title],
    ["explore description", l.description],
  ]),
];
const counts = fromContent.reduce((m, [k]) => ((m[k] = (m[k] ?? 0) + 1), m), {});
console.log(
  `        ${Object.entries(counts)
    .map(([k, n]) => `${n} ${k}`)
    .join(", ")}`,
);
const missingContent = fromContent.filter(([, s]) => !text.includes(s));
ok(missingContent.length === 0, `all ${fromContent.length} render verbatim`);
for (const [k, s] of missingContent) console.log(`        missing ${k}: "${s.slice(0, 90)}"`);

// The table's cells, exactly (not just somewhere on the page)
const table = html.match(/<table[\s\S]*?<\/table>/)?.[0] ?? "";
const cells = [...table.matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => strip(m[2]));
const expectCells = [
  ...c.bySubtype.headers,
  ...c.bySubtype.rows.flatMap((r) => [r.label, r.items.map((i) => plain(i.text)).join("; ")]),
];
ok(JSON.stringify(cells) === JSON.stringify(expectCells), `the table's ${expectCells.length} cells match exactly`);
ok(/<em>ESR1<\/em>/.test(table) && /<em>BRCA<\/em>/.test(table), "ESR1 and BRCA in italics in the table");

/* ------------------------------------------------------------------ */
// The client's brief, exactly as sent (gene names without the asterisks).
const BRIEF = [
  "What are the latest advancements in breast cancer treatment options?",
  "Breast cancer treatment has shifted rapidly from broad, one-size-fits-all chemotherapy toward hyper-targeted therapies tailored to a tumor's exact molecular and genetic profile. The most significant recent breakthroughs span antibody-drug conjugates, oral hormone therapies, immunotherapy, and de-escalated surgical approaches.",
  "Antibody-Drug Conjugates (ADCs)",
  'ADCs act as "smart bombs"—an antibody seeks out a specific protein on cancer cells and delivers a potent chemotherapy payload directly inside, sparing most healthy tissue.',
  'Redefining "HER2-Low" and "HER2-Ultralow"',
  "Historically, patients were classified strictly as HER2-positive or HER2-negative. Drugs like trastuzumab deruxtecan (Enhertu) have proven highly effective for patients with very low levels of HER2 expression, fundamentally changing how pathologists classify and treat what was previously labeled HER2-negative metastatic breast cancer.",
  "TROP2-Targeted ADCs",
  "Medications such as sacituzumab govitecan (Trodelvy) and datopotamab deruxtecan target the TROP2 protein, offering new options for both triple-negative breast cancer (TNBC) and hormone receptor-positive (HR+) cancers that have stopped responding to endocrine therapy.",
  "Next-Generation Oral Hormone Therapies (SERDs)",
  "For HR-positive, HER2-negative breast cancer—the most common subtype—tumors frequently develop mutations in the ESR1 gene, making them resistant to standard hormone blockers like aromatase inhibitors.",
  "Oral SERDs (Selective Estrogen Receptor Degraders)",
  "Previously, the only approved SERD (fulvestrant) required painful monthly intramuscular injections. Newer oral options like elacestrant (Orserdu) and emerging agents (such as camizestrant and imlunestrant) bind to and degrade mutated estrogen receptors, allowing patients to take a daily pill rather than switching immediately to IV chemotherapy.",
  "Targeted Pathway Inhibitors & CDK4/6 Expansion",
  "CDK4/6 Inhibitors in Early-Stage Disease",
  "Drugs like abemaciclib (Verzenio) and ribociclib (Kisqali)—long established in metastatic care—are now approved as adjuvant (post-surgery) therapies for high-risk, early-stage HR+/HER2- breast cancer to significantly lower recurrence rates.",
  "PI3K/AKT/mTOR Pathway Drugs",
  "For tumors carrying PIK3CA, AKT1, or PTEN alterations, targeted therapies like capivasertib (Truqap) and inavolisib block the signaling pathways that drive tumor survival and endocrine resistance.",
  "Immunotherapy & Cancer Vaccines",
  "Checkpoint Inhibitors in Early TNBC",
  "Combining pembrolizumab (Keytruda) with chemotherapy before and after surgery has become a standard of care for high-risk, early-stage triple-negative breast cancer, substantially improving pathologic complete response rates and event-free survival.",
  "Personalized mRNA & Peptide Vaccines",
  "Clinical trials are actively testing personalized neoantigen vaccines (similar to mRNA platforms) designed to train a patient's immune system to recognize and destroy microscopic residual cancer cells after surgery, aiming to prevent relapse in high-risk subtypes.",
  "Liquid Biopsies (ctDNA) & Treatment De-escalation",
  "Circulating Tumor DNA (ctDNA)",
  "Ultra-sensitive blood tests now detect microscopic fragments of tumor DNA shed into the bloodstream months or years before a recurrence appears on a scan. Oncologists are increasingly using ctDNA to monitor treatment response in real time and identify who needs intensified therapy versus who can safely avoid extra chemo.",
  "Less Invasive Surgery & Radiation",
  "Advances in neoadjuvant (pre-surgery) systemic therapy allow many tumors to shrink completely before an operation. Consequently, fewer patients require full axillary lymph node dissections (reducing lymphedema risk), and shorter, hypofractionated radiation schedules—or omitting radiation altogether in select low-risk, older patients—are becoming standard.",
  "Subtype",
  "Key Recent Advancements",
  "HR+ / HER2-",
  "Adjuvant CDK4/6 inhibitors (ribociclib, abemaciclib); oral SERDs for ESR1 mutations; AKT/PI3K inhibitors (capivasertib, inavolisib)",
  "HER2-Positive & HER2-Low",
  "Trastuzumab deruxtecan (Enhertu) expanding into HER2-low/ultralow and earlier lines of therapy; tucatinib combinations for brain metastases",
  "Triple-Negative (TNBC)",
  "Perioperative pembrolizumab immunotherapy; TROP2-directed ADCs (sacituzumab govitecan); PARP inhibitors for BRCA carriers",
  "Compare treatments by breast cancer subtype",
  "Break down the standard and emerging treatments specifically for HR-positive, HER2-positive, and triple-negative breast cancer.",
  "Explain how liquid biopsies (ctDNA) work",
  "How do circulating tumor DNA (ctDNA) liquid biopsies work in breast cancer monitoring, and are they widely available?",
  "Learn about antibody-drug conjugates (ADCs)",
  "Explain how antibody-drug conjugates like Enhertu work and what side effects patients should watch for.",
];
console.log(`\n2 · The original brief (${BRIEF.length} strings)`);
const missingBrief = BRIEF.filter((s) => !text.includes(s));
ok(missingBrief.length === 0, "nothing from the brief is missing");
for (const s of missingBrief) console.log(`        missing: "${s.slice(0, 90)}"`);
const notInContent = BRIEF.filter((s) => !fromContent.some(([, x]) => x.includes(s)));
ok(notInContent.length === 0, "every brief string is held in the content file as CLIENT text");
for (const s of notInContent) console.log(`        not in content: "${s.slice(0, 90)}"`);

/* ------------------------------------------------------------------ */
console.log("\n3 · Headings, structured data, meta");
const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({
  level: +m[1],
  text: strip(m[2]),
}));
ok(headings.filter((h) => h.level === 1).length === 1 && headings[0]?.level === 1, "exactly one H1, first");
const skips = headings.filter((h, i) => i > 0 && h.level > headings[i - 1].level + 1);
ok(skips.length === 0, `no skipped heading level${skips.length ? `: ${skips.map((h) => h.text).join(" | ")}` : ""}`);
console.log(`        outline: ${headings.map((h) => `H${h.level}`).join(" ")}`);

const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
  JSON.parse(m[1]),
);
ok(blocks.length === 1, `one JSON-LD block (found ${blocks.length})`);
const graph = blocks[0]?.["@graph"] ?? [];
const ids = new Set(graph.map((n) => n["@id"]));
const refs = [];
JSON.stringify(blocks[0], (k, v) => (k === "@id" && typeof v === "string" ? (refs.push(v), v) : v));
const unresolved = [...new Set(refs)].filter((r) => !ids.has(r) && !r.endsWith("/#website"));
ok(unresolved.length === 0, `every @id resolves${unresolved.length ? ` (missing: ${unresolved.join(", ")})` : ""}`);
const types = graph.flatMap((n) => [n["@type"]].flat());
for (const t of ["MedicalWebPage", "Article", "BreadcrumbList", "MedicalCondition", "MedicalClinic"])
  ok(types.includes(t), `@graph has ${t}`);
ok(!types.includes("FAQPage"), "no FAQPage");
const webpage = graph.find((n) => n["@type"] === "MedicalWebPage");
ok(webpage?.audience?.["@type"] === "Patient", "MedicalWebPage audience: Patient");
ok(
  c.reviewedOn ? webpage?.lastReviewed === c.reviewedOn : !("lastReviewed" in (webpage ?? {})),
  "lastReviewed only once reviewedOn is set",
);
ok(graph.find((n) => n["@type"] === "Article")?.headline === c.hero.h1, "Article headline is the H1");
ok(
  graph.find((n) => n["@type"] === "BreadcrumbList")?.itemListElement?.at(-1)?.item === c.meta.canonical,
  "breadcrumb ends on the page",
);

const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
ok(title === c.meta.title && title.length <= 60, `title (${title.length} characters)`);
ok(
  description === c.meta.description && description.length >= 150 && description.length <= 160,
  `description (${description.length} characters)`,
);
ok(html.includes(`<link rel="canonical" href="${c.meta.canonical}"/>`), "canonical");
ok(built("sitemap.xml.body").includes(`<loc>${c.meta.canonical}</loc>`), "sitemap lists the page");
ok(
  c.advancements.every((a) => built("llms.txt.body").includes(`${c.meta.canonical}#${a.id}`)),
  "llms.txt lists the 5 sections",
);
ok(built("llms-full.txt.body").includes(plain(c.serds.lead)), "llms-full.txt carries the section text");

console.log(failures.length ? `\n${failures.length} check(s) failed.` : "\nAll checks passed.");
process.exit(failures.length ? 1 : 0);
