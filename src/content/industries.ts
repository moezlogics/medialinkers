/**
 * Built-in industry pages. The deploy step copies them into the database (Admin > Industries);
 * until it has, the site renders these directly so the pages are always reachable.
 */
import { INDUSTRIES_A } from "./industries-a";
import { INDUSTRIES_B } from "./industries-b";
import { INDUSTRIES_C } from "./industries-c";

export const INDUSTRIES = [...INDUSTRIES_A, ...INDUSTRIES_B, ...INDUSTRIES_C];

export const INDUSTRIES_PAGE = {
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
