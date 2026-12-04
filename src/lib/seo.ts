import type { Metadata } from "next";
import type { Faq, IndustryDoc, PageDoc, PostDoc, ProjectDoc, Seo, ServiceDoc, SiteSettings } from "./types";
import { absUrl, plainHighlight, SITE_URL, stripHtml, truncate } from "./utils";
import { cleanDescription, cleanTitle, firstText } from "./seo-text";

/* eslint-disable @typescript-eslint/no-explicit-any */

type MetaInput = {
  seo?: Seo;
  /** Fallback title when no meta title is set (never include the site name) */
  title: string;
  description?: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  authors?: string[];
  noindex?: boolean;
};

/** Default social image: generated on the fly from the page title. */
export function ogFallback(title: string) {
  return `/og?title=${encodeURIComponent(plainHighlight(title).slice(0, 90))}`;
}

/** Absolute canonical URL: no query string, no hash, no trailing slash (except the home page). */
export function canonicalUrl(path: string, override?: string) {
  const raw = override && /^https?:\/\//i.test(override.trim()) ? override.trim() : absUrl(path || "/");
  try {
    const u = new URL(raw);
    u.search = "";
    u.hash = "";
    const s = u.toString();
    return u.pathname === "/" ? s.replace(/\/$/, "") : s.replace(/\/+$/, "");
  } catch {
    return absUrl(path);
  }
}

export function buildMetadata(settings: SiteSettings, input: MetaInput): Metadata {
  const seo = input.seo ?? {};
  const site = settings.siteName;
  const title = cleanTitle(seo.metaTitle || input.title, site) || site;
  const description = cleanDescription(seo.metaDescription || input.description || settings.seo.defaultDescription);
  const canonical = canonicalUrl(input.path, seo.canonical);
  const custom = seo.ogImage || input.image || settings.seo.ogImage;
  const image = custom ? absUrl(custom) : absUrl(ogFallback(title));
  const index = settings.seo.allowIndexing && !seo.noindex && !input.noindex;
  const follow = settings.seo.allowIndexing && !seo.nofollow;
  const socialTitle = cleanTitle(seo.ogTitle || title, site);
  const socialDescription = cleanDescription(seo.ogDescription || description, 200);
  const images = [{ url: image, alt: socialTitle, ...(custom ? {} : { width: 1200, height: 630, type: "image/png" }) }];

  return {
    // Absolute: the site name is never appended after a separator
    title: { absolute: title },
    description,
    keywords: seo.keywords || seo.focusKeyword || undefined,
    alternates: { canonical },
    robots: {
      index,
      follow,
      googleBot: { index, follow, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: input.type ?? "website",
      url: canonical,
      siteName: site,
      title: socialTitle,
      description: socialDescription,
      images,
      locale: "en_PK",
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime || input.publishedTime,
            section: input.section,
            tags: input.tags?.length ? input.tags : undefined,
            authors: input.authors?.length ? input.authors : undefined,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [{ url: image, alt: socialTitle }],
      ...(settings.seo.twitterHandle ? { site: settings.seo.twitterHandle, creator: settings.seo.twitterHandle } : {}),
    },
  };
}

/* ---------------- Automatic titles and descriptions for CMS pages ---------------- */

/** The page's main heading and intro text, used when no meta title / description is set. */
export function pageAutoMeta(page: PageDoc) {
  const sections = (page.sections || []).filter((s) => s.enabled !== false);
  const hero = sections.find((s) => s.type === "hero" || s.type === "pageHero" || s.type === "contact");
  const heroTitle = plainHighlight(hero?.data?.title || "");
  const title = heroTitle.length >= 20 && heroTitle.length <= 70 ? heroTitle : page.title;
  const description = firstText(
    hero?.data?.text,
    hero?.data?.description,
    ...sections.map((s) => s.data?.text || s.data?.content || s.data?.statement),
  );
  return { title, description };
}

/* ---------------- JSON-LD: one connected graph per page ---------------- */

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const LOGO_ID = `${SITE_URL}/#logo`;

const idOf = (path: string, frag: string) => `${canonicalUrl(path)}#${frag}`;
const list = (v?: string) => (v ? v.split(",").map((a) => a.trim()).filter(Boolean) : []);

/** Organisation + website, on every page. Services become its offer catalogue. */
export function organizationLd(s: SiteSettings, services: Pick<ServiceDoc, "title" | "slug" | "excerpt">[] = []) {
  const sameAs = Object.values(s.social).filter(Boolean);
  const areaServed = list(s.organization.areaServed);
  const logo = s.logo ? absUrl(s.logo) : absUrl("/icon.svg");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: s.siteName,
        legalName: s.organization.legalName || s.siteName,
        alternateName: s.siteName.replace(/\s+/g, ""),
        url: SITE_URL,
        logo: { "@type": "ImageObject", "@id": LOGO_ID, url: logo, contentUrl: logo, caption: s.siteName },
        image: { "@id": LOGO_ID },
        description: s.seo.defaultDescription,
        slogan: s.tagline || undefined,
        foundingDate: s.organization.foundingYear || undefined,
        priceRange: s.organization.priceRange || undefined,
        email: s.contact.email || undefined,
        telephone: s.contact.phone || undefined,
        address: {
          "@type": "PostalAddress",
          streetAddress: s.contact.address || undefined,
          addressLocality: s.contact.city || undefined,
          addressCountry: s.contact.country || "PK",
        },
        ...(s.organization.latitude && s.organization.longitude
          ? { geo: { "@type": "GeoCoordinates", latitude: s.organization.latitude, longitude: s.organization.longitude } }
          : {}),
        areaServed: areaServed.length ? areaServed : "Pakistan",
        knowsAbout: services.length ? services.map((x) => x.title) : undefined,
        ...(services.length
          ? {
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital marketing services",
                itemListElement: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, url: absUrl(`/${x.slug}`), description: x.excerpt || undefined } })),
              },
            }
          : {}),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: s.contact.phone || undefined,
            email: s.contact.email || undefined,
            areaServed: areaServed.length ? areaServed : "PK",
            availableLanguage: ["English", "Urdu"],
          },
        ],
        sameAs: sameAs.length ? sameAs : undefined,
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: SITE_URL,
        name: s.siteName,
        description: s.tagline || s.seo.defaultDescription,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-PK",
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[], path = crumbs[crumbs.length - 1]?.path || "/") {
  return {
    "@type": "BreadcrumbList",
    "@id": idOf(path, "breadcrumb"),
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: plainHighlight(c.name), item: canonicalUrl(c.path) })),
  };
}

type WebPageOpts = {
  type?: string | string[];
  name: string;
  description?: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  breadcrumb?: boolean;
  mainEntity?: string;
  /** E-E-A-T: named author / reviewer (a person) — the organisation is used when empty */
  author?: { name: string; role?: string; url?: string } | null;
  reviewer?: { name: string; role?: string; url?: string } | null;
};

function personLd(p: { name: string; role?: string; url?: string }) {
  return { "@type": "Person", name: p.name, jobTitle: p.role || undefined, url: p.url ? absUrl(p.url) : undefined, worksFor: { "@id": ORG_ID } };
}

/** The page itself, linked to the website, organisation, breadcrumb and main entity. */
export function webPageLd(o: WebPageOpts) {
  const url = canonicalUrl(o.path);
  return {
    "@type": o.type || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: plainHighlight(o.name),
    description: o.description ? cleanDescription(o.description, 300) : undefined,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-PK",
    ...(o.image ? { primaryImageOfPage: { "@type": "ImageObject", url: absUrl(o.image) }, image: absUrl(o.image) } : {}),
    ...(o.datePublished ? { datePublished: o.datePublished } : {}),
    ...(o.dateModified ? { dateModified: o.dateModified } : {}),
    ...(o.breadcrumb ? { breadcrumb: { "@id": idOf(o.path, "breadcrumb") } } : {}),
    ...(o.mainEntity ? { mainEntity: { "@id": o.mainEntity } } : {}),
    ...(o.author !== undefined ? { author: o.author ? personLd(o.author) : { "@id": ORG_ID } } : {}),
    ...(o.reviewer ? { reviewedBy: personLd(o.reviewer), lastReviewed: o.dateModified } : {}),
  };
}

export function faqLd(faqs: Faq[], path = "/") {
  const items = faqs.filter((f) => f.q && f.a);
  if (!items.length) return null;
  return {
    "@type": "FAQPage",
    "@id": idOf(path, "faq"),
    isPartOf: { "@id": idOf(path, "webpage") },
    mainEntity: items.map((f) => ({ "@type": "Question", name: stripHtml(f.q), acceptedAnswer: { "@type": "Answer", text: stripHtml(f.a) } })),
  };
}

function priceNumber(p?: string) {
  const n = parseFloat(String(p ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : undefined;
}

function currencyCode(c?: string) {
  const v = (c || "").trim().toLowerCase();
  if (v.startsWith("rs") || v === "pkr" || v === "₨") return "PKR";
  if (v === "£" || v === "gbp") return "GBP";
  if (v === "€" || v === "eur") return "EUR";
  if (v === "aed") return "AED";
  return "USD";
}

type Pkg = NonNullable<ServiceDoc["packages"]>[number];

/** Packages as offers with real prices (packages without a number are left out). */
export function offersLd(packages: Pkg[], url: string) {
  return packages
    .filter((p) => priceNumber(p.price) !== undefined)
    .map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: priceNumber(p.price),
      priceCurrency: currencyCode(p.currency),
      description: p.perfectFor || undefined,
      url,
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
    }));
}

export function serviceLd(s: ServiceDoc, settings: SiteSettings, opts: { path: string; parent?: ServiceDoc | null } = { path: `/${s.slug}` }) {
  const { path, parent } = opts;
  const url = canonicalUrl(path);
  // Sub-service pages are the best catalogue entries; otherwise fall back to the "what's included" list
  const catalogue = s.children?.length
    ? s.children.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.title, description: c.excerpt || undefined, url: canonicalUrl(`${path}/${c.slug}`) } }))
    : (s.features || []).map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.title, description: f.text || undefined } }));
  const packages = s.packages?.length ? s.packages : parent?.packages || [];
  const offers = offersLd(packages, `${url}#packages`);
  const area = list(settings.organization.areaServed);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.title,
    serviceType: parent ? parent.title : s.title,
    ...(parent ? { category: parent.title, isRelatedTo: { "@id": `${canonicalUrl(`/${parent.slug}`)}#service` } } : {}),
    description: cleanDescription(s.seo?.metaDescription || s.excerpt || stripHtml(s.heroText), 300),
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    provider: { "@id": ORG_ID },
    brand: { "@id": ORG_ID },
    areaServed: area.length ? area : "Pakistan",
    ...(s.image ? { image: absUrl(s.image) } : {}),
    ...(catalogue.length ? { hasOfferCatalog: { "@type": "OfferCatalog", name: s.featuresTitle ? plainHighlight(s.featuresTitle) : s.title, itemListElement: catalogue } } : {}),
    ...(offers.length ? { offers } : {}),
  };
}

/** Industry page: the agency's marketing service aimed at one audience (e.g. dentists). */
export function industryLd(i: IndustryDoc, settings: SiteSettings, services: { title: string; slug: string }[]) {
  const path = `/industries/${i.slug}`;
  const url = canonicalUrl(path);
  const area = list(settings.organization.areaServed);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: cleanTitle(i.seo?.metaTitle || i.heroTitle || i.title, settings.siteName),
    serviceType: "Digital marketing and SEO",
    description: cleanDescription(i.seo?.metaDescription || i.excerpt || stripHtml(i.heroText), 300),
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    provider: { "@id": ORG_ID },
    audience: { "@type": "BusinessAudience", name: i.shortTitle || i.title },
    areaServed: area.length ? area : "Pakistan",
    ...(services.length
      ? { hasOfferCatalog: { "@type": "OfferCatalog", name: `Services for ${i.shortTitle || i.title}`, itemListElement: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, url: canonicalUrl(`/${x.slug}`) } })) } }
      : {}),
  };
}

export function articleLd(p: PostDoc, settings: SiteSettings) {
  const path = `/blog/${p.slug}`;
  const url = canonicalUrl(path);
  const image = p.seo?.ogImage || p.coverImage || ogFallback(p.title);
  const authorName = p.author?.name || p.authorName;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${url}#webpage` },
    headline: truncate(cleanTitle(p.seo?.metaTitle || p.title, settings.siteName), 110),
    description: cleanDescription(p.seo?.metaDescription || p.excerpt || stripHtml(p.content), 300),
    image: { "@type": "ImageObject", url: absUrl(image), ...(p.coverImage ? {} : { width: 1200, height: 630 }) },
    datePublished: p.publishedAt,
    dateModified: p.updatedAt || p.publishedAt,
    // Named author when there is one, otherwise the agency itself
    author: authorName ? { "@type": "Person", name: authorName, worksFor: { "@id": ORG_ID } } : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    articleSection: p.category?.name,
    keywords: p.tags?.length ? p.tags.join(", ") : undefined,
    wordCount: stripHtml(p.content).split(" ").filter(Boolean).length || undefined,
    inLanguage: "en-PK",
  };
}

/** Case study as an Article about the client's results, written and published by the agency. */
export function caseStudyLd(p: ProjectDoc, services: string[], siteName = "Media Linkers") {
  const path = `/case-studies/${p.slug}`;
  const url = canonicalUrl(path);
  const image = p.seo?.ogImage || p.coverImage || p.proofs?.[0]?.image || ogFallback(p.title);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${url}#webpage` },
    headline: truncate(cleanTitle(p.seo?.metaTitle || p.title, siteName), 110),
    description: cleanDescription(p.seo?.metaDescription || p.excerpt, 300),
    image: { "@type": "ImageObject", url: absUrl(image) },
    datePublished: p.createdAt,
    dateModified: p.updatedAt || p.createdAt,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    articleSection: "Case study",
    about: [
      ...(p.confidential || !p.client ? [] : [{ "@type": "Organization", name: p.client, ...(p.website ? { url: p.website } : {}) }]),
      ...services.map((name) => ({ "@type": "Service", name, provider: { "@id": ORG_ID } })),
    ],
    ...(p.location ? { contentLocation: { "@type": "Place", name: p.location } } : {}),
    keywords: [p.industry, ...services].filter(Boolean).join(", ") || undefined,
    inLanguage: "en-PK",
  };
}

/** Ordered list of links, e.g. services on /services or articles on /blog. */
export function itemListLd(items: { name: string; path: string; image?: string }[], path = "/", name?: string) {
  if (!items.length) return null;
  return {
    "@type": "ItemList",
    "@id": idOf(path, "list"),
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: canonicalUrl(it.path), name: plainHighlight(it.name), ...(it.image ? { image: absUrl(it.image) } : {}) })),
  };
}

/** Pricing / package pages: the packages as an offer catalogue. */
export function packagesLd(groups: { title: string; slug: string; packages: Pkg[] }[], path: string) {
  const url = canonicalUrl(path);
  const items = groups.flatMap((g) =>
    offersLd(g.packages, `${url}#packages`).map((o) => ({ ...o, name: `${g.title}: ${o.name}`, itemOffered: { "@type": "Service", name: g.title, url: canonicalUrl(`/${g.slug}`) } })),
  );
  if (!items.length) return null;
  return { "@type": "OfferCatalog", "@id": idOf(path, "packages"), name: "Packages and pricing", itemListElement: items };
}

/** Admin-typed JSON-LD: kept as its own script, exactly as written. Invalid JSON is ignored. */
export function customLd(json?: string) {
  if (!json?.trim()) return null;
  try {
    return { __raw: JSON.parse(json) };
  } catch {
    return null;
  }
}

/** Picks the schema.org page type from the page slug when the admin left it as plain WebPage. */
export function pageSchemaType(slug: string, chosen?: string) {
  // FAQ questions get their own FAQPage node, so the page itself stays a WebPage
  if (chosen === "FAQPage") return "WebPage";
  if (chosen && chosen !== "WebPage") return chosen;
  if (slug === "about-us" || /^about/.test(slug)) return "AboutPage";
  if (/contact/.test(slug)) return "ContactPage";
  if (slug === "blog" || slug === "case-studies" || slug === "services" || slug === "industries") return "CollectionPage";
  return "WebPage";
}
