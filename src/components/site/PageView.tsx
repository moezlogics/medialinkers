import SectionRenderer from "@/components/sections/SectionRenderer";
import JsonLd from "./JsonLd";
import { getCategory, getIndustries, getPosts, getProjects, getServices, getSettings } from "@/lib/data";
import { breadcrumbLd, canonicalUrl, customLd, faqLd, itemListLd, packagesLd, pageAutoMeta, pageSchemaType, webPageLd } from "@/lib/seo";
import type { Faq, PageDoc } from "@/lib/types";

export function pagePath(slug: string) {
  return slug === "home" ? "/" : `/${slug}`;
}

/** Renders a CMS page (sections) with structured data built from what the page actually shows. */
export default async function PageView({ page, blogPage, blogCategory, pathOverride }: { page: PageDoc; blogPage?: number; blogCategory?: string; pathOverride?: string }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const path = pathOverride || pagePath(page.slug);
  const enabled = page.sections.filter((s) => s.enabled !== false);
  const has = (type: string) => enabled.some((s) => s.type === type);
  const faqs: Faq[] = enabled.filter((s) => s.type === "faq").flatMap((s) => s.data.items || []);
  const home = page.slug === "home";
  const auto = pageAutoMeta(page);

  // Lists the page shows: services, case studies or blog posts
  let list = null;
  if (has("blogList")) {
    const category = blogCategory ? await getCategory(blogCategory) : null;
    const perPage = Number(enabled.find((s) => s.type === "blogList")?.data.perPage) || 9;
    const { posts } = await getPosts({ page: blogPage || 1, perPage, category: category?._id });
    list = itemListLd(posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}`, image: p.coverImage })), path, page.title);
  } else if (page.slug === "industries") {
    const industries = await getIndustries();
    list = itemListLd(industries.map((i) => ({ name: i.title, path: `/industries/${i.slug}` })), path, "Industries");
  } else if (page.slug === "case-studies" || (has("work") && !home)) {
    const projects = await getProjects();
    list = itemListLd(projects.map((p) => ({ name: p.title, path: `/case-studies/${p.slug}` })), path, "Case studies");
  } else if (page.slug === "services" || (has("services") && !home)) {
    list = itemListLd(services.map((s) => ({ name: s.title, path: `/${s.slug}` })), path, "Services");
  }

  // Pricing sections become an offer catalogue with real prices
  const pricing = enabled
    .filter((s) => s.type === "pricing")
    .flatMap((sec) => services.filter((s) => s.packages?.length && (!sec.data.service || s.slug === sec.data.service)))
    .map((s) => ({ title: s.title, slug: s.slug, packages: s.packages || [] }));
  const offers = pricing.length ? packagesLd(pricing, path) : null;

  const crumbs = blogCategory
    ? [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: page.title, path }]
    : [{ name: "Home", path: "/" }, { name: page.title, path }];

  const ld = [
    webPageLd({
      type: pageSchemaType(blogCategory ? "blog" : page.slug, page.schemaType),
      name: page.seo?.metaTitle || (home ? settings.seo.defaultTitle : "") || auto.title,
      description: page.seo?.metaDescription || auto.description || settings.seo.defaultDescription,
      path,
      image: page.seo?.ogImage,
      datePublished: page.createdAt,
      dateModified: page.updatedAt,
      breadcrumb: !home,
      mainEntity: list ? `${canonicalUrl(path)}#list` : offers ? `${canonicalUrl(path)}#packages` : undefined,
    }),
    home ? null : breadcrumbLd(crumbs, path),
    faqLd(faqs, path),
    list,
    offers,
    customLd(page.seo?.schemaJson),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <SectionRenderer sections={page.sections} ctx={{ settings, services, page, path, blogPage, blogCategory }} />
    </>
  );
}
