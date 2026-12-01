/**
 * Meta titles rewritten as natural, keyword-first phrases without a separator or the site
 * name (Dec 2026). Applied on deploy by sync-case-studies.ts: a stored title is only replaced
 * while it still matches the old wording exactly, so titles edited in the admin are kept.
 */
export const RETITLED: Record<string, string> = {
  "About Media Linkers — Digital Marketing Agency Since 2008": "About Media Linkers, a Digital Marketing Agency Since 2008",
  "Digital Marketing Services in Pakistan | Media Linkers": "Digital Marketing Services in Pakistan for Every Business",
  "Contact Media Linkers — Get a Free Proposal": "Contact Media Linkers for a Free Digital Marketing Proposal",
  "Digital Marketing Packages & Pricing | Media Linkers": "Digital Marketing Packages and Pricing in Pakistan",
  "SEO Packages in Pakistan | Affordable Monthly SEO Plans": "Affordable Monthly SEO Packages in Pakistan",
  "Frequently Asked Questions | Media Linkers": "Digital Marketing and SEO FAQs Answered by Our Experts",
  "Case Studies — Real SEO & Digital Marketing Results | Media Linkers": "SEO and Digital Marketing Case Studies with Real Results",
  "SEO Services in Pakistan To Get Rank Higher on Search Engines": "SEO Services in Pakistan to Rank Higher on Google",
  "SEO Content Writing Services | Best Agency in Pakistan": "Best SEO Content Writing Services in Pakistan",
  "Best Web Design and Development Services Agency Pakistan": "Best Web Design and Development Services in Pakistan",
  "Best PPC Advertising Services Agency Pakistan": "Best PPC Advertising Services in Pakistan",
  "Local SEO Services in Pakistan | Rank in Google Maps": "Local SEO Services in Pakistan to Rank in Google Maps",
  "AI SEO Services (AEO & GEO) | Rank in AI Search Results": "AI SEO Services (AEO and GEO) to Rank in AI Search Results",
  "Technical SEO Services | Site Audit, Speed & Indexing Fixes": "Technical SEO Services for Site Audits, Speed and Indexing",
  "On-Page SEO Services in Pakistan | Optimize Every Page": "On-Page SEO Services in Pakistan to Optimize Every Page",
  "E-commerce SEO Services | Shopify & WooCommerce SEO": "E-commerce SEO Services for Shopify and WooCommerce Stores",
  "International SEO Services | Rank in Global Markets": "International SEO Services to Rank in Global Markets",
  "Facebook Marketing Services in Pakistan | Media Linkers": "Facebook Marketing Services in Pakistan for Growing Brands",
  "Instagram Marketing Services in Pakistan | Reels, Content & Ads": "Instagram Marketing Services in Pakistan for Reels and Ads",
  "LinkedIn Marketing Services for B2B | Media Linkers": "LinkedIn Marketing Services for B2B Companies",
  "TikTok Marketing Services in Pakistan | Videos & Ads": "TikTok Marketing Services in Pakistan for Videos and Ads",
  "Blog Writing Services in Pakistan | SEO Blog Posts": "SEO Blog Writing Services in Pakistan",
  "Website Content Writing Services | SEO Web Copy": "Website Content Writing Services for SEO Web Copy",
  "Product Description Writing Services | E-commerce Copy": "Product Description Writing Services for E-commerce Stores",
  "Copywriting Services in Pakistan | Ads, Emails & Landing Pages": "Copywriting Services in Pakistan for Ads and Landing Pages",
  "WordPress Development Services in Pakistan | Custom WP Sites": "Custom WordPress Development Services in Pakistan",
  "E-commerce Website Development in Pakistan | Shopify & WooCommerce": "Shopify and WooCommerce Website Development in Pakistan",
  "Custom Web Design Services in Pakistan | UI/UX Design": "Custom Web Design and UI/UX Services in Pakistan",
  "Landing Page Design Services | High-Converting Pages": "High-Converting Landing Page Design Services",
  "Website Maintenance Services in Pakistan | Support Plans": "Website Maintenance and Support Plans in Pakistan",
  "Google Ads Management Services in Pakistan | PPC Experts": "Google Ads Management Services in Pakistan by PPC Experts",
  "Facebook & Instagram Ads Management | Meta Ads Agency": "Facebook and Instagram Ads Management by a Meta Ads Agency",
  "Google Shopping Ads Management | Product Listing Ads": "Google Shopping Ads Management for Product Listings",
  "Remarketing & Retargeting Services | Google & Meta Ads": "Remarketing and Retargeting Services for Google and Meta Ads",
  "Khan Baba E-commerce Website Case Study | Media Linkers": "Khan Baba E-commerce Website Design and Development Case Study",
  "Misali Foods E-commerce Website Case Study | Media Linkers": "Misali Foods E-commerce Website Design and Development Case Study",
};

/** Pages that had no meta title at all. */
export const NEW_PAGE_TITLES: Record<string, string> = {
  "privacy-policy": "Media Linkers Privacy Policy",
  "terms-conditions": "Media Linkers Terms and Conditions",
};
