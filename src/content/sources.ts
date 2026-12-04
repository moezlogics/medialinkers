/**
 * Official documentation each service guide is based on, shown as "Sources and further
 * reading" at the end of the guide. Every link was checked to resolve (Dec 2026).
 */
type Source = { title: string; url: string };

const G = {
  starter: { title: "Google Search Central: SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  helpful: { title: "Google: Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  eeat: { title: "Google Search Central blog: E-E-A-T and the quality rater guidelines", url: "https://developers.google.com/search/blog/2022/12/google-raters-guidelines-e-e-a-t" },
  essentials: { title: "Google Search Essentials", url: "https://developers.google.com/search/docs/essentials" },
  spam: { title: "Google Search: spam policies (including link spam)", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
  cwv: { title: "Google Search: understanding Core Web Vitals", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
  vitals: { title: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" },
  schema: { title: "Google Search: introduction to structured data", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
  js: { title: "Google Search: JavaScript SEO basics", url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" },
  titles: { title: "Google Search: influencing title links", url: "https://developers.google.com/search/docs/appearance/title-link" },
  ai: { title: "Google Search: AI features and your website", url: "https://developers.google.com/search/docs/appearance/ai-features" },
  hreflang: { title: "Google Search: localized versions of your pages (hreflang)", url: "https://developers.google.com/search/docs/specialty/international/localized-versions" },
  ecommerce: { title: "Google Search: e-commerce SEO best practices", url: "https://developers.google.com/search/docs/specialty/ecommerce" },
  local: { title: "Google Business Profile Help: tips to improve your local ranking", url: "https://support.google.com/business/answer/7091" },
  ads: { title: "Google Ads Help: your guide to Google Ads", url: "https://support.google.com/google-ads/answer/6146252" },
  merchant: { title: "Google Merchant Center: product data specification", url: "https://support.google.com/merchants/answer/7052112" },
  ga4: { title: "Google Analytics Help: the next generation of Google Analytics (GA4)", url: "https://support.google.com/analytics/answer/10089681" },
  gtm: { title: "Google Tag Manager Help: create an account and container", url: "https://support.google.com/tagmanager/answer/6103696" },
  wp: { title: "WordPress Developer Resources: hardening WordPress", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" },
  meta: { title: "Meta for Business: Facebook and Instagram ads", url: "https://www.facebook.com/business/ads" },
  linkedin: { title: "LinkedIn Marketing Solutions: LinkedIn ads", url: "https://business.linkedin.com/marketing-solutions/ads" },
  tiktok: { title: "TikTok Ads Manager Help Center", url: "https://ads.tiktok.com/help/" },
} satisfies Record<string, Source>;

export const SOURCES: Record<string, Source[]> = {
  "seo-services": [G.starter, G.essentials, G.helpful, G.spam, G.ai],
  "social-media-marketing": [G.meta, G.linkedin, G.tiktok],
  "seo-content-writing-service-pakistan": [G.helpful, G.eeat, G.titles, G.ai],
  "web-design-and-development-services-pakistan": [G.cwv, G.vitals, G.starter, G.wp],
  "ppc-advertising-services-pakistan": [G.ads, G.meta, G.merchant],
  "analytics-reporting": [G.ga4, G.gtm, G.ads],
  "local-seo": [G.local, G.starter, G.schema],
  "ai-seo": [G.ai, G.helpful, G.schema, G.eeat],
  "technical-seo": [G.essentials, G.cwv, G.js, G.schema],
  "on-page-seo": [G.starter, G.titles, G.helpful, G.schema],
  "off-page-seo": [G.spam, G.essentials, G.eeat],
  "ecommerce-seo": [G.ecommerce, G.schema, G.merchant],
  "international-seo": [G.hreflang, G.starter],
  "facebook-marketing": [G.meta],
  "instagram-marketing": [G.meta],
  "linkedin-marketing": [G.linkedin],
  "tiktok-marketing": [G.tiktok],
  "blog-writing": [G.helpful, G.eeat, G.titles],
  "website-content-writing": [G.helpful, G.starter, G.titles],
  "product-description-writing": [G.ecommerce, G.helpful, G.merchant],
  copywriting: [G.ads, G.meta, G.helpful],
  "wordpress-development": [G.wp, G.cwv, G.starter],
  "ecommerce-website-development": [G.ecommerce, G.cwv, G.merchant],
  "custom-web-design": [G.cwv, G.vitals],
  "landing-page-design": [G.ads, G.cwv, G.meta],
  "website-maintenance": [G.wp, G.cwv],
  "google-ads-management": [G.ads, G.ga4, G.gtm],
  "facebook-instagram-ads": [G.meta],
  "google-shopping-ads": [G.merchant, G.ads, G.ecommerce],
  remarketing: [G.ads, G.meta, G.ga4],
  // Industry pages
  "healthcare-seo": [G.eeat, G.helpful, G.local, G.schema],
  "seo-for-doctors": [G.local, G.eeat, G.helpful],
  "dental-seo": [G.local, G.helpful, G.ads],
  "law-firm-seo": [G.eeat, G.helpful, G.local],
  "real-estate-marketing": [G.starter, G.meta, G.local],
  "ecommerce-marketing": [G.ecommerce, G.merchant, G.meta],
  "restaurant-marketing": [G.local, G.meta, G.tiktok],
  "education-marketing": [G.starter, G.ads, G.meta],
  "travel-tourism-marketing": [G.starter, G.ads, G.local],
  "automotive-marketing": [G.local, G.spam, G.ads],
  "construction-marketing": [G.helpful, G.local, G.starter],
  "beauty-salon-marketing": [G.local, G.meta, G.tiktok],
  "financial-services-marketing": [G.eeat, G.helpful, G.ads],
  "saas-it-marketing": [G.hreflang, G.helpful, G.linkedin, G.ai],
  "manufacturing-b2b-marketing": [G.hreflang, G.ecommerce, G.linkedin],
  "events-entertainment-marketing": [G.schema, G.local, G.meta],
};

/** HTML block appended to a guide. */
export function sourcesHtml(slug: string) {
  const list = SOURCES[slug];
  if (!list?.length) return "";
  return `
<h2>Sources and further reading</h2>
<p>This guide is written from our team’s day-to-day experience and checked against the official documentation:</p>
<ul>
${list.map((s) => `<li><a href="${s.url}" rel="noopener" target="_blank">${s.title}</a></li>`).join("\n")}
</ul>`;
}
