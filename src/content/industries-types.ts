import type { Faq } from "@/lib/types";

type Item = { title: string; text: string; icon: string };

/** One industry landing page. `services` are service slugs, resolved to ids when seeding. */
export type IndustrySeed = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  order: number;
  showOnHome: boolean;
  excerpt: string;
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  searchQuery: string;
  searches: string[];
  painsTitle: string;
  pains: Item[];
  solutionsTitle: string;
  solutions: Item[];
  services: string[];
  whyTitle: string;
  content: string;
  bodyTitle: string;
  body: string;
  caseStudyMatch: string;
  faqs: Faq[];
  seo: { metaTitle: string; metaDescription: string; focusKeyword: string; keywords: string };
};
