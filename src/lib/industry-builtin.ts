import { INDUSTRIES, INDUSTRIES_PAGE } from "@/content/industries";
import { sourcesHtml } from "@/content/sources";
import type { IndustryDoc, PageDoc, ServiceDoc } from "./types";

/** Built-in industry pages as documents, with linked services resolved to real ids. */
export function builtInIndustries(services: ServiceDoc[]): IndustryDoc[] {
  const ids = new Map<string, string>();
  for (const m of services) {
    ids.set(m.slug, m._id);
    for (const c of m.children || []) ids.set(c.slug, c._id);
  }
  return INDUSTRIES.map(({ services: svc, body, ...rest }) => ({
    ...rest,
    _id: `builtin-${rest.slug}`,
    body: body + sourcesHtml(rest.slug),
    serviceRefs: svc.map((s) => ids.get(s)).filter(Boolean) as string[],
    stats: [],
    process: [],
    ctaLabel: "Get a free marketing plan",
    status: "published" as const,
  }));
}

/** The /industries hub page used until the deploy step has created it in the database. */
export function builtInIndustriesPage(): PageDoc {
  return { _id: "builtin-industries", ...INDUSTRIES_PAGE } as unknown as PageDoc;
}
