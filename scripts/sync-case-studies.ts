/**
 * Adds new case studies (and any missing screenshots) to the database and applies small
 * content fixes (renamed case studies, meta titles). Safe to run on every deploy: content
 * edited in the admin panel is never overwritten.
 * Run: npx tsx scripts/sync-case-studies.ts
 */
import { config } from "dotenv";
// Reads .env.local first, then .env (whichever the server uses)
config({ path: [".env.local", ".env"], quiet: true });
import mongoose from "mongoose";
import { importCaseStudies } from "./import-case-studies";
import { Media, Page, Post, Project, Service } from "../src/lib/models";
import { NEW_PAGE_TITLES, RETITLED } from "./seo-titles";

// Case studies that were renamed (old slug → new slug) and screenshots that were renamed.
// The old entries are removed so the new anonymous versions are created in their place.
const RENAMED_CASE_STUDIES: Record<string, string> = {
  "zmobiles-pk": "mobile-store-seo-pakistan",
  "mymobile-pk": "tech-store-seo-pakistan",
};
const RENAMED_FILES: Record<string, string> = {
  "zmobiles-gsc.png": "mobile-store-gsc.png",
  "mymobile-gsc.png": "tech-store-gsc.png",
};

async function applyRenames() {
  for (const [from, to] of Object.entries(RENAMED_FILES)) {
    await Media.updateOne({ originalName: from }, { $set: { originalName: to } });
  }
  for (const [from, to] of Object.entries(RENAMED_CASE_STUDIES)) {
    const res = await Project.deleteOne({ slug: from });
    if (res.deletedCount) console.log(`  ↻ case study renamed: ${from} → ${to}`);
  }
}

// Totals across all case studies (Nov 2026)
export const CASE_STUDY_STATS = [
  { value: "850K+", label: "Organic clicks delivered" },
  { value: "90M+", label: "Google search impressions" },
  { value: "31×", label: "Biggest traffic jump" },
  { value: "6", label: "Countries · 15+ industries" },
];

/** Meta titles without "| Media Linkers"-style separators; only titles still in their old wording change. */
async function applyTitleFixes() {
  let n = 0;
  for (const [from, to] of Object.entries(RETITLED)) {
    for (const M of [Page, Service, Project, Post]) {
      const r = await (M as typeof Page).updateMany({ "seo.metaTitle": from }, { $set: { "seo.metaTitle": to } });
      n += r.modifiedCount;
    }
  }
  for (const [slug, title] of Object.entries(NEW_PAGE_TITLES)) {
    const r = await Page.updateOne({ slug, $or: [{ "seo.metaTitle": "" }, { "seo.metaTitle": { $exists: false } }] }, { $set: { "seo.metaTitle": title } });
    n += r.modifiedCount;
  }
  if (n) console.log(`  ↻ meta titles updated: ${n}`);
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI missing — add it to .env or .env.local");
  await mongoose.connect(uri);
  await applyRenames();
  await applyTitleFixes();
  await importCaseStudies();
  // Refresh the totals on /case-studies only while they still show the first-launch numbers
  const res = await Page.updateOne(
    { slug: "case-studies", sections: { $elemMatch: { type: "stats", "data.items.0.value": "84K+" } } },
    { $set: { "sections.$.data.items": CASE_STUDY_STATS } },
  );
  if (res.modifiedCount) console.log("  ↻ /case-studies totals updated");
  await Page.updateOne(
    { slug: "case-studies", "seo.metaDescription": /84K\+ organic clicks/ },
    { $set: { "seo.metaDescription": "Real results from Media Linkers clients: 850K+ organic clicks and 90M+ Google impressions across 6 countries — SEO, local SEO, AI visibility and web development." } },
  );
  await mongoose.disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await mongoose.disconnect();
  process.exit(1);
});
