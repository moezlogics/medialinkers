/**
 * Applies the Dec 2026 SEO copy rewrite (pages + services) once per database.
 * Before anything is changed, the current version of every touched page and service is
 * saved to the `contentbackups` collection, so it can be restored if needed.
 */
import mongoose from "mongoose";
import { Page, Service, Setting } from "../../src/lib/models";
import { PAGES } from "./pages";
import { MAIN_A } from "./services-main-a";
import { MAIN_B } from "./services-main-b";
import { SUB_SEO } from "./services-sub-seo";
import { SUB_SOCIAL_CONTENT } from "./services-sub-social-content";
import { SUB_WEB_PPC } from "./services-sub-web-ppc";
import { sourcesHtml } from "../../src/content/sources";

/* eslint-disable @typescript-eslint/no-explicit-any */

export const CONTENT_VERSION = "content-2026-12";
export const SERVICES = { ...MAIN_A, ...MAIN_B, ...SUB_SEO, ...SUB_SOCIAL_CONTENT, ...SUB_WEB_PPC };

export async function applyContent({ force = false } = {}) {
  const key = `migration:${CONTENT_VERSION}`;
  if (!force && (await Setting.exists({ key }))) return;
  const backups = mongoose.connection.db!.collection("contentbackups");
  let pages = 0;
  let services = 0;

  for (const [slug, patch] of Object.entries(PAGES)) {
    const page: any = await Page.findOne({ slug }).lean();
    if (!page) continue;
    await backups.insertOne({ version: CONTENT_VERSION, kind: "page", slug, doc: page, at: new Date() });
    const sections: any[] = page.sections || [];
    for (const p of patch.patch || []) {
      const matches = sections.filter((s) => s.type === p.type);
      const target = matches[p.nth ?? 0];
      if (target) target.data = { ...(target.data || {}), ...p.data };
    }
    for (const ins of patch.insert || []) {
      if (sections.some((s) => s.uid === ins.uid)) continue;
      const at = sections.findIndex((s) => s.type === ins.before);
      const section = { uid: ins.uid, type: ins.section.type, enabled: true, label: "", data: ins.section.data };
      if (at === -1) sections.push(section);
      else sections.splice(at, 0, section);
    }
    await Page.updateOne({ _id: page._id }, { $set: { sections, seo: { ...(page.seo || {}), ...(patch.seo || {}) } } });
    pages++;
  }

  for (const [slug, copy] of Object.entries(SERVICES)) {
    const svc: any = await Service.findOne({ slug }).lean();
    if (!svc) continue;
    await backups.insertOne({ version: CONTENT_VERSION, kind: "service", slug, doc: svc, at: new Date() });
    const { seo, ...fields } = copy;
    if (fields.body) fields.body = fields.body + sourcesHtml(slug);
    await Service.updateOne({ _id: svc._id }, { $set: { ...fields, seo: { ...(svc.seo || {}), ...seo } } });
    services++;
  }

  await Setting.updateOne({ key }, { $set: { key, data: { appliedAt: new Date(), pages, services } } }, { upsert: true });
  console.log(`  ↻ SEO content rewrite applied: ${pages} pages, ${services} services (old versions saved in "contentbackups")`);
}
