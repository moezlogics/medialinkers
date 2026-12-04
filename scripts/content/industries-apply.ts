/**
 * Creates the industry landing pages, the /industries page and a menu link — only what is
 * missing, so pages edited in the admin are never overwritten. Safe to run on every deploy.
 */
import { Industry, Page, Service, Setting } from "../../src/lib/models";
import { INDUSTRIES_A } from "./industries-a";
import { INDUSTRIES_B } from "./industries-b";
import { INDUSTRIES_C } from "./industries-c";
import { sourcesHtml } from "./sources";

/* eslint-disable @typescript-eslint/no-explicit-any */

export const INDUSTRIES = [...INDUSTRIES_A, ...INDUSTRIES_B, ...INDUSTRIES_C];

const INDUSTRIES_PAGE = {
  title: "Industries",
  slug: "industries",
  status: "published",
  schemaType: "CollectionPage",
  seo: {
    metaTitle: "Industries We Serve with SEO and Digital Marketing",
    metaDescription: "SEO and digital marketing for healthcare, doctors, dentists, law firms, real estate, e-commerce, restaurants, education, travel and more in Pakistan.",
    focusKeyword: "digital marketing for industries",
  },
  sections: [
    {
      uid: "industries-hero",
      type: "pageHero",
      enabled: true,
      label: "",
      data: {
        eyebrow: "Industries",
        title: "Digital marketing built for your *industry*",
        text: "Every industry searches, compares and buys differently. Our SEO, content, social media and ads specialists know what works for clinics, law firms, property businesses, online stores, restaurants, schools and more.",
        primaryCta: { label: "Get a free marketing plan", href: "/contact-us" },
        secondaryCta: { label: "See our results", href: "/case-studies" },
        variant: "light",
        shapes: "auto",
        showBreadcrumb: true,
      },
    },
    { uid: "industries-grid", type: "industries", enabled: true, label: "", data: { eyebrow: "Who we help", title: "Industries we *serve*", text: "Choose your industry to see the challenges we solve, the searches we target and the results we deliver.", source: "auto", layout: "cards", items: [] } },
    {
      uid: "industries-copy",
      type: "richText",
      enabled: true,
      label: "",
      data: {
        eyebrow: "Why it matters",
        title: "Why industry experience *matters* in marketing",
        width: "narrow",
        content: `
<p>A dentist, a law firm and an online store all need customers — but the way those customers search and decide is completely different. Patients look for nearby clinics with strong reviews. Legal clients compare credentials and experience. Shoppers compare prices and delivery times. Marketing that ignores those differences wastes budget.</p>
<h3>What changes from one industry to the next</h3>
<ul>
<li><strong>The searches people make</strong> — “near me”, “price in Pakistan”, “best … in Lahore” or long research questions.</li>
<li><strong>What builds trust</strong> — credentials for doctors and lawyers, project portfolios for builders, reviews for restaurants.</li>
<li><strong>Advertising rules</strong> — healthcare, finance and some other categories have strict Google and Meta ad policies.</li>
<li><strong>Buying cycles</strong> — a restaurant visit is decided in minutes; a factory order can take months.</li>
</ul>
<p>Since 2008 our team has run SEO, content, social media and ad campaigns for businesses in Pakistan, the USA, the UK, Canada, Australia and Germany. Each industry page above explains the challenges we see, the searches we target and how we measure results. Don’t see yours? <a href="/contact-us">Tell us about your business</a> — the same principles apply.</p>`,
      },
    },
    {
      uid: "industries-faq",
      type: "faq",
      enabled: true,
      label: "",
      data: {
        eyebrow: "FAQs",
        title: "Industry marketing *questions*",
        text: "",
        items: [
          { q: "Do you only work with the industries listed?", a: "No. These are the industries we work with most often, but our SEO, content, social media and ads services work for any business. Contact us to discuss yours." },
          { q: "Do you follow advertising rules for regulated industries?", a: "Yes. Healthcare, financial services and some other categories have special Google and Meta ad policies, and we plan campaigns and landing pages to follow them." },
          { q: "Can you show results from my industry?", a: "Our case studies cover healthcare, real estate, e-commerce, restaurants, B2B, automotive and more, with numbers from clients’ own Search Console accounts." },
          { q: "Will you work with my competitors?", a: "We discuss potential conflicts openly before starting and keep every client’s data and strategy confidential." },
        ],
      },
    },
    { uid: "industries-cta", type: "cta", enabled: true, label: "", data: { eyebrow: "Let's talk", title: "Ready to grow your *business*?", text: "Book a free 30-minute strategy call with a specialist who knows your industry.", primaryCta: { label: "Start a project", href: "/contact-us" }, secondaryCta: { label: "Free SEO audit", href: "#free-audit" }, variant: "dark" } },
  ],
};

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
