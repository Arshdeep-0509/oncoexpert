// /breast-cancer-faq/ audit of the BUILT page (run `npm run build` first). Usage: npm run audit:faq
// Checks: one H1 and no skipped heading level; one JSON-LD @graph whose @ids resolve, with an FAQPage
// of every question; title / description / canonical exactly as the client sent them; the sitemap
// and llms.txt list the page; and every CLIENT string of the brief appears verbatim in the rendered
// text. The brief's strings are copied here on purpose (not imported), so the check is independent
// of content/pages/breast-cancer-faq.ts. Exit code 1 on any failure.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const built = (f) => fs.readFileSync(path.join(root, ".next/server/app", f), "utf8");
const html = built("breast-cancer-faq.html");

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

/** The page's visible text: no scripts, styles or comments; tags become spaces. */
const text = decode(
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?(span|em|strong|a|b|i)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " "),
).replace(/\s+/g, " ");

/* ------------------------------------------------------------------ */
console.log("\nHeadings");
const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({
  level: Number(m[1]),
  text: decode(m[2].replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .trim(),
}));
ok(headings.filter((h) => h.level === 1).length === 1, "exactly one H1");
ok(headings[0]?.level === 1, "the H1 comes first");
let prev = 0;
const skips = [];
for (const h of headings) {
  if (h.level > prev + 1) skips.push(`H${prev} → H${h.level} "${h.text}"`);
  prev = h.level;
}
ok(skips.length === 0, `no skipped heading level${skips.length ? `: ${skips.join("; ")}` : ""}`);
console.log(`        outline: ${headings.map((h) => `H${h.level}`).join(" ")}`);

/* ------------------------------------------------------------------ */
console.log("\nStructured data");
const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
  JSON.parse(m[1]),
);
ok(blocks.length === 1, `one JSON-LD block (found ${blocks.length})`);
const graph = blocks[0]?.["@graph"] ?? [];
const ids = new Set(graph.map((n) => n["@id"]).filter(Boolean));
const refs = [];
JSON.stringify(blocks[0], (k, v) => (k === "@id" && typeof v === "string" ? (refs.push(v), v) : v));
// The site-wide WebSite node lives on Home (as on every page's graph).
const unresolved = [...new Set(refs)].filter((r) => !ids.has(r) && !r.endsWith("/#website"));
ok(unresolved.length === 0, `every @id resolves${unresolved.length ? ` (missing: ${unresolved.join(", ")})` : ""}`);
const types = graph.map((n) => n["@type"]).flat();
for (const t of ["MedicalWebPage", "FAQPage", "BreadcrumbList", "MedicalCondition", "MedicalClinic"])
  ok(types.includes(t), `@graph has ${t}`);
const webpage = graph.find((n) => n["@type"] === "MedicalWebPage");
ok(webpage?.audience?.["@type"] === "Patient", "MedicalWebPage audience: Patient");
ok(graph.find((n) => n["@id"] === webpage?.about?.["@id"])?.name === "Breast cancer", "about: Breast cancer");
const faq = graph.find((n) => n["@type"] === "FAQPage");
ok(faq?.mainEntity?.length === 12, `FAQPage has 12 questions (found ${faq?.mainEntity?.length})`);
const h3s = new Set(headings.filter((h) => h.level === 3).map((h) => h.text));
const notShown = (faq?.mainEntity ?? []).filter((q) => !h3s.has(q.name)).map((q) => q.name);
ok(
  notShown.length === 0,
  `every FAQPage question is a visible H3${notShown.length ? ` (not: ${notShown.join(" | ")})` : ""}`,
);
const answersShown = (faq?.mainEntity ?? []).filter((q) => !text.includes(q.acceptedAnswer.text.split(". ")[0]));
ok(answersShown.length === 0, "every FAQPage answer starts with text that renders on the page");
const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList")?.itemListElement ?? [];
ok(crumbs.at(-1)?.item === "https://oncoxpert.in/breast-cancer-faq/", "breadcrumb ends on the page");

/* ------------------------------------------------------------------ */
console.log("\nMeta, sitemap, llms.txt");
const meta = (re) => decode(html.match(re)?.[1] ?? "");
ok(meta(/<title>([^<]*)<\/title>/) === "Breast Cancer FAQs: Causes, Chemotherapy & Treatment | OncoXpert", "title");
ok(
  meta(/<meta name="description" content="([^"]*)"/) ===
    "Find answers to common questions about breast cancer, including causes, chemotherapy, targeted therapy, hormone therapy, treatment options, cancer spread and treatment costs.",
  "description",
);
ok(meta(/<link rel="canonical" href="([^"]*)"/) === "https://oncoxpert.in/breast-cancer-faq/", "canonical");
ok(built("sitemap.xml.body").includes("<loc>https://oncoxpert.in/breast-cancer-faq/</loc>"), "sitemap lists the page");
const llms = built("llms.txt.body");
ok(
  (llms.match(/\]\(https:\/\/oncoxpert\.in\/breast-cancer-faq\/#/g) ?? []).length === 12,
  "llms.txt lists the 12 questions",
);
ok(
  built("llms-full.txt.body").includes("### Is Breast Cancer Treatment Expensive in Bangalore?"),
  "llms-full.txt has the answers",
);

/* ------------------------------------------------------------------ */
// Every CLIENT string of the brief (steps 1–4), exactly as sent.
const CLIENT = [
  // Step 1
  "Breast Cancer: Causes, Symptoms, Treatment Options & Frequently Asked Questions",
  "Understanding Breast Cancer",
  "Breast Cancer Treatment Options",
  "Hormone Therapy and Breast Cancer Risk",
  "Breast Cancer Treatment Costs",
  "Breast Cancer Treatment at OncoXpert, Bangalore",
  // Q1
  "Why Does Breast Cancer Occur?",
  "Breast cancer develops when abnormal changes in breast cells cause them to grow and multiply uncontrollably.",
  "There is no single cause of breast cancer. Several factors may increase the risk, including:",
  "Increasing age.",
  "Family history of breast or ovarian cancer.",
  "Inherited genetic mutations such as BRCA1 and BRCA2.",
  "Certain hormonal and reproductive factors.",
  "Previous exposure to radiation.",
  "Obesity, alcohol consumption and certain lifestyle factors.",
  "However, some people develop breast cancer without any identifiable risk factors. Having a risk factor does not necessarily mean someone will develop breast cancer.",
  // Q2
  "Will Breast Cancer Spread to Other Parts of the Body?",
  "Yes. Breast cancer can spread beyond the breast to nearby lymph nodes and other organs through the blood or lymphatic system. This process is known as metastasis.",
  "Common sites of distant spread include the bones, lungs, liver and brain.",
  "The risk of spread depends on factors such as cancer stage, tumour biology and disease progression. Early diagnosis and appropriate treatment can help reduce the risk of recurrence and improve outcomes.",
  // Q3
  "Why Is Breast Cancer Awareness and Early Detection Important?",
  "Breast cancer awareness and early detection are important because identifying breast cancer at an earlier stage can improve treatment options and outcomes.",
  "Being aware of changes such as a breast lump, nipple discharge, changes in breast shape or skin dimpling can help people seek medical attention promptly.",
  "Regular screening based on age and individual risk, along with timely medical evaluation of unusual symptoms, plays an important role in breast health.",
  // Q4
  "What Are the Different Types of Breast Cancer Therapy?",
  "Breast cancer therapy includes several treatment options, such as breast cancer surgery, chemotherapy, radiation therapy, hormone therapy, targeted therapy and immunotherapy.",
  "The recommended treatment depends on the cancer stage, tumour size, lymph node involvement, hormone receptor status (ER/PR), HER2 status and the patient's overall health.",
  "Some patients may require a combination of treatments, while others may need only selected therapies. At OncoXpert, treatment planning is based on individual diagnosis and clinical evaluation.",
  // Q5
  "What Is Breast Cancer Chemotherapy?",
  "Breast cancer chemotherapy is a medical treatment that uses anti-cancer medicines to destroy cancer cells or stop them from growing and dividing.",
  "It may be recommended before surgery to shrink a tumour, after surgery to reduce the risk of cancer recurrence, or in advanced breast cancer to control disease progression.",
  "Chemotherapy can be administered through an intravenous infusion or oral medication, depending on the prescribed treatment protocol.",
  // Q6
  "Is Breast Cancer Chemotherapy Painful?",
  "Breast cancer chemotherapy is generally not painful during administration, although some patients may experience discomfort when an IV line or injection is inserted.",
  "However, chemotherapy can cause side effects such as fatigue, nausea, hair loss, mouth sores and changes in appetite. The intensity of these side effects varies depending on the medicines used and the patient's response.",
  "Doctors can recommend supportive medications and care strategies to help manage these effects throughout treatment.",
  // Q7
  "What Is Targeted Therapy for Breast Cancer?",
  "Targeted therapy is a type of cancer treatment that identifies and attacks specific proteins or molecular changes responsible for cancer cell growth.",
  "For example, patients with HER2-positive breast cancer may benefit from medicines such as trastuzumab. Other targeted medicines may be recommended for selected patients based on hormone receptor status or genetic testing.",
  "Before recommending targeted therapy, doctors evaluate tumour biomarkers and other diagnostic findings to determine whether the patient is likely to benefit.",
  // Q8
  "Can Breast Cancer Be Cured With Chemotherapy Alone?",
  "Chemotherapy alone is not sufficient to cure every type or stage of breast cancer.",
  "For many patients with early-stage breast cancer, surgery plays an important role in treatment. Depending on the cancer type and stage, chemotherapy may be recommended before or after surgery, alongside radiation, hormone therapy or targeted therapy.",
  "In certain advanced or metastatic cases, systemic treatments may be used to control the disease and manage symptoms.",
  "The possibility of cure depends on several factors, including cancer stage, tumour biology and response to treatment.",
  // Q9
  "What Does Breast Cancer Treatment Look Like?",
  "Breast cancer treatment usually follows a personalized treatment plan based on the diagnosis and stage of the disease.",
  "A typical treatment journey may involve:",
  "Diagnosis",
  "Clinical examination, mammogram, ultrasound and biopsy.",
  "Cancer profiling",
  "Evaluation of tumour grade and ER, PR and HER2 receptor status.",
  "Treatment planning",
  "Deciding whether surgery, chemotherapy or other treatments should be given first.",
  "Surgery, chemotherapy, radiation therapy, hormone therapy or targeted therapy, depending on individual requirements.",
  "Follow-up",
  "Regular consultations, monitoring and recovery support.",
  "Not every patient requires all these treatments. The treatment sequence is decided by the oncology team.",
  // Q10
  "Can Hormone Therapy Cause Breast Cancer?",
  "It is important to distinguish between hormone replacement therapy and hormone therapy used to treat breast cancer.",
  "Menopausal hormone replacement therapy, particularly combined estrogen and progestogen therapy, may increase breast cancer risk depending on the type and duration of use.",
  "On the other hand, hormone therapy used in breast cancer treatment, such as tamoxifen or aromatase inhibitors, is designed to block hormonal effects or reduce hormone production to control hormone-sensitive cancer.",
  "Patients should discuss their individual risks and benefits with their treating doctor.",
  // Q11
  "Does Estrogen Therapy Increase the Risk of Breast Cancer?",
  "Systemic estrogen therapy used during menopause may influence breast cancer risk. The risk varies depending on whether estrogen is used alone or combined with progestogen, the duration of treatment and individual medical history.",
  "Estrogen-only therapy and combined hormone therapy do not have identical risk profiles. Patients considering menopausal hormone therapy should discuss their personal breast cancer risk with a qualified healthcare professional.",
  // Q12
  "Is Breast Cancer Treatment Expensive in Bangalore?",
  "The cost of breast cancer treatment in Bangalore depends on the cancer stage, type of surgery, medicines, number of chemotherapy cycles, radiation requirements, hospital facilities and other medical needs.",
  "At OncoXpert, indicative treatment costs currently include:",
  "Breast cancer surgery",
  "₹70,000 onwards",
  "Chemotherapy",
  "₹12,000 per cycle onwards",
  "Radiation therapy",
  "₹65,000 onwards",
  "Immunotherapy",
  "₹17,000 per cycle",
  "These are indicative starting prices displayed by OncoXpert and are not guaranteed complete treatment costs. Targeted therapy, additional investigations, hospital charges and other requirements may affect the final estimate.",
  "Patients can request a personalized treatment estimate and discuss available insurance assistance and treatment options with the team.",
];

console.log(`\nCLIENT strings (${CLIENT.length})`);
const missing = CLIENT.filter((s) => !text.includes(s));
ok(missing.length === 0, `all ${CLIENT.length} CLIENT strings render verbatim`);
for (const s of missing) console.log(`        missing: "${s}"`);

console.log(failures.length ? `\n${failures.length} check(s) failed.` : "\nAll checks passed.");
process.exit(failures.length ? 1 : 0);
