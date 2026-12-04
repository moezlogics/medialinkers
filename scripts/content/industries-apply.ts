/**
 * Creates the industry landing pages, the /industries page and a menu link — only what is
 * missing, so pages edited in the admin are never overwritten. Safe to run on every deploy.
 */
import { Industry, Page, Service, Setting } from "../../src/lib/models";
import { INDUSTRIES, INDUSTRIES_PAGE } from "../../src/content/industries";
import { sourcesHtml } from "../../src/content/sources";

/* eslint-disable @typescript-eslint/no-explicit-any */


export async function seedIndustries() {
  const services = await Service.find({}, "slug").lean<{ _id: unknown; slug: string }[]>();
  const bySlug = new Map(services.map((s) => [s.slug, s._id]));
  let created = 0;
  for (const seed of INDUSTRIES) {
    if (await Industry.exists({ slug: seed.slug })) continue;
    const { services: svc, body, ...rest } = seed;
    await Industry.create({
      ...rest,
      body: body + sourcesHtml(seed.slug),
      serviceRefs: svc.map((s) => bySlug.get(s)).filter(Boolean),
      ctaLabel: "Get a free marketing plan",
      status: "published",
    });
    created++;
  }
  if (created) console.log(`  + industry pages created: ${created}`);

  if (!(await Page.exists({ slug: "industries" }))) {
    await Page.create(INDUSTRIES_PAGE);
    console.log("  + /industries page created");
  }

  // Add "Industries" to the main menu once, right after Services / Case Studies
  const site: any = await Setting.findOne({ key: "site" }).lean();
  const nav: any[] | undefined = site?.data?.nav;
  if (Array.isArray(nav) && !nav.some((n) => n?.href === "/industries")) {
    const after = Math.max(nav.findIndex((n) => /case-studies/.test(n?.href || "")), nav.findIndex((n) => n?.href === "/services"));
    nav.splice(after >= 0 ? after + 1 : nav.length, 0, { label: "Industries", href: "/industries" });
    await Setting.updateOne({ key: "site" }, { $set: { "data.nav": nav } });
    console.log("  + Industries added to the menu");
  }
}
