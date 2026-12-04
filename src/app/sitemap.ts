import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/db";
import { getIndustries, getSettings } from "@/lib/data";
import { Category, Industry, Page, Post, Project, Service } from "@/lib/models";
import { canonicalUrl } from "@/lib/seo";
import { absUrl } from "@/lib/utils";

/**
 * Automatic XML sitemap: every published, indexable page, service, sub-service, article,
 * blog category (with posts) and case study, with real last-modified dates and images.
 * Rebuilt at least hourly and whenever content is saved in the admin.
 */
export const revalidate = 3600;

type Row = { _id: unknown; slug: string; updatedAt?: Date; coverImage?: string; image?: string; parent?: unknown };
type ProjectRow = Row & { proofs?: { image?: string }[]; screens?: { image?: string }[] };

const images = (...urls: (string | undefined)[]) => {
  const list = [...new Set(urls.filter(Boolean) as string[])].slice(0, 8).map((u) => absUrl(u));
  return list.length ? list : undefined;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSettings();
  if (!settings.seo.allowIndexing) return [];
  await connectDB();
  const now = new Date();
  // Industry pages from the admin, or the built-in ones before the deploy step has copied them in
  const industries: Row[] = (await Industry.estimatedDocumentCount())
    ? await Industry.find({ status: "published", "seo.noindex": { $ne: true } }, "slug updatedAt image").lean<Row[]>()
    : (await getIndustries()).map((i) => ({ _id: i._id, slug: i.slug }));
  const hubInDb = await Page.exists({ slug: "industries" });
  const [pages, services, posts, categories, projects] = await Promise.all([
    Page.find({ status: "published", showInSitemap: { $ne: false }, "seo.noindex": { $ne: true } }, "slug updatedAt seo.canonical").lean<(Row & { seo?: { canonical?: string } })[]>(),
    Service.find({ status: "published" }, "slug updatedAt image parent seo.noindex").lean<(Row & { seo?: { noindex?: boolean } })[]>(),
    Post.find({ status: "published", publishedAt: { $lte: now }, "seo.noindex": { $ne: true } }, "slug updatedAt coverImage category").lean<(Row & { category?: unknown })[]>(),
    Category.find({}, "slug updatedAt").lean<Row[]>(),
    Project.find({ status: "published", "seo.noindex": { $ne: true } }, "slug updatedAt coverImage proofs.image screens.image").lean<ProjectRow[]>(),
  ]);

  // Sub-services live under their main service: /seo-services/local-seo
  const bySlug = new Map(services.filter((s) => !s.parent).map((s) => [String(s._id), s.slug]));
  const serviceRows = services
    .filter((s) => !s.seo?.noindex && (!s.parent || bySlug.has(String(s.parent))))
    .map((s) => ({ ...s, path: s.parent ? `/${bySlug.get(String(s.parent))}/${s.slug}` : `/${s.slug}` }));

  // Only categories that have at least one live article, dated by their newest article
  const catLatest = new Map<string, Date>();
  for (const p of posts) {
    const k = String(p.category || "");
    if (k && (!catLatest.has(k) || (p.updatedAt && p.updatedAt > catLatest.get(k)!))) catLatest.set(k, p.updatedAt || now);
  }

  const newest = (rows: { updatedAt?: Date }[]) => rows.reduce<Date | undefined>((m, r) => (r.updatedAt && (!m || r.updatedAt > m) ? r.updatedAt : m), undefined);
  const siteUpdated = newest([...pages, ...services, ...posts, ...projects]);

  return [
    ...pages
      // A page whose canonical points elsewhere is not listed (the other URL is)
      .filter((p) => !p.seo?.canonical || canonicalUrl(p.slug === "home" ? "/" : `/${p.slug}`, p.seo.canonical) === canonicalUrl(p.slug === "home" ? "/" : `/${p.slug}`))
      .map((p) => ({
        url: canonicalUrl(p.slug === "home" ? "/" : `/${p.slug}`),
        // Listing pages change whenever what they list changes
        lastModified: p.slug === "home" ? siteUpdated : p.slug === "blog" ? newest(posts) || p.updatedAt : p.slug === "case-studies" ? newest(projects) || p.updatedAt : p.updatedAt,
        changeFrequency: "weekly" as const,
        priority: p.slug === "home" ? 1 : ["services", "case-studies", "contact-us"].includes(p.slug) ? 0.9 : 0.7,
      })),
    ...serviceRows.map((s) => ({ url: canonicalUrl(s.path), lastModified: s.updatedAt, changeFrequency: "weekly" as const, priority: s.parent ? 0.8 : 0.9, images: images(s.image) })),
    ...(hubInDb || !industries.length ? [] : [{ url: canonicalUrl("/industries"), changeFrequency: "weekly" as const, priority: 0.8 }]),
    ...industries.map((x) => ({ url: canonicalUrl(`/industries/${x.slug}`), lastModified: x.updatedAt, changeFrequency: "monthly" as const, priority: 0.8, images: images(x.image) })),
    ...posts.map((p) => ({ url: canonicalUrl(`/blog/${p.slug}`), lastModified: p.updatedAt, changeFrequency: "monthly" as const, priority: 0.7, images: images(p.coverImage) })),
    ...categories
      .filter((c) => catLatest.has(String(c._id)))
      .map((c) => ({ url: canonicalUrl(`/blog/category/${c.slug}`), lastModified: catLatest.get(String(c._id)), changeFrequency: "weekly" as const, priority: 0.5 })),
    ...projects.map((p) => ({
      url: canonicalUrl(`/case-studies/${p.slug}`),
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: images(p.coverImage, ...(p.screens || []).map((x) => x.image), ...(p.proofs || []).map((x) => x.image)),
    })),
  ];
}
