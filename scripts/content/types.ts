export type Faq = { q: string; a: string };

/** Fields of a service page that the Dec 2026 copy rewrite sets. */
export type ServiceCopy = {
  heroText?: string;
  excerpt?: string;
  whyTitle?: string;
  content?: string;
  bodyTitle?: string;
  body?: string;
  faqs?: Faq[];
  ctaTitle?: string;
  ctaText?: string;
  statsTitle?: string;
  stats?: { value: string; label: string }[];
  seo: { metaTitle: string; metaDescription: string; focusKeyword: string; keywords?: string };
};
