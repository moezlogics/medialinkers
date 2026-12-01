/**
 * Page copy, Dec 2026 rewrite. Keyword-led, written for people first.
 * Primary keyword per page is in `seo.focusKeyword`; supporting terms are used naturally
 * in headings, intro copy and FAQs (no stuffing).
 */

export type SectionPatch = { type: string; nth?: number; data: Record<string, unknown> };
export type NewSection = { uid: string; before: string; section: { type: string; data: Record<string, unknown> } };
export type PagePatch = { seo?: Record<string, string>; patch?: SectionPatch[]; insert?: NewSection[] };

/** Totals read from the client accounts in our case studies (Google Search Console). */
const VERIFIED_STATS = [
  { value: "850K+", label: "Organic clicks delivered to clients" },
  { value: "90M+", label: "Google search impressions earned" },
  { value: "31×", label: "Biggest organic traffic jump" },
  { value: "6", label: "Countries with client results" },
  { value: "17+", label: "Years in digital marketing" },
];

const PROCESS = [
  { title: "Market & competitor research", text: "We study your customers, your keywords and the competitors already winning them, so the plan starts from real demand.", icon: "search" },
  { title: "Website & account audit", text: "A hands-on review of your site, Google Business Profile, ads and social accounts to find quick wins and hidden blockers.", icon: "gauge" },
  { title: "A clear growth plan", text: "A prioritised roadmap tied to leads, sales and cost per customer — with monthly targets you can hold us to.", icon: "target" },
  { title: "Execution by specialists", text: "SEO, content, ads, design and development are done by the people who specialise in them, not by one generalist.", icon: "rocket" },
  { title: "Reporting & improvement", text: "Plain-English monthly reports and a strategy call. We double down on what brings customers and cut what doesn't.", icon: "line-chart" },
];

const CTA_FIX = { primaryCta: { label: "Start a project", href: "/contact-us" }, secondaryCta: { label: "Free SEO audit", href: "#free-audit" } };

const GENERAL_FAQS = [
  {
    q: "What does a digital marketing agency in Pakistan do?",
    a: "A digital marketing agency helps your business get found and chosen online. At Media Linkers that means SEO to rank on Google, social media marketing on Facebook, Instagram, TikTok and LinkedIn, Google and Meta ads, content writing, website design and development, and analytics that show what each rupee brings back.",
  },
  {
    q: "How much do digital marketing services cost in Pakistan?",
    a: "It depends on the service, your competition and how fast you want to grow. Our SEO and social media packages are monthly, with clear deliverables and no hidden fees, and ad budgets are paid directly to Google or Meta. See the pricing page for current packages, or ask for a custom proposal.",
  },
  {
    q: "Which service should my business start with?",
    a: "If you need customers this month, start with Google Ads or Meta ads. If you want steady leads without paying for every click, start with SEO and local SEO. If people don't trust your website yet, fix the website first. In the free audit we tell you honestly which order makes sense for you.",
  },
  {
    q: "How long does it take to see results?",
    a: "Paid ads can bring enquiries within days. SEO usually shows clear movement in 2–4 months and strong results in 6–12 months, depending on your website and competition. Some of our clients grew much faster — see the case studies for real timelines.",
  },
  {
    q: "Do you work with businesses in Lahore, Karachi and outside Pakistan?",
    a: "Yes. Our team is based in Islamabad and works with businesses across Pakistan, including Lahore, Karachi, Rawalpindi and Faisalabad, as well as clients in the USA, UK, UAE, Canada, Australia and Germany. Everything runs remotely, with calls on Zoom, Google Meet or WhatsApp.",
  },
  {
    q: "Can you help my business appear in ChatGPT and Google AI Overviews?",
    a: "Yes. Our AI SEO service (AEO and GEO) structures your content, brand mentions and schema so AI assistants such as ChatGPT, Gemini, Perplexity and Google AI Overviews understand and recommend your business.",
  },
  {
    q: "Is the SEO audit really free?",
    a: "Yes. Send your website and email, and a senior SEO specialist reviews it by hand and emails you a clear, prioritised report within 24 hours. No automated tool dump and no obligation.",
  },
  {
    q: "Will I own my website, ad accounts and data?",
    a: "Always. Your website, domain, Google Analytics, Search Console, Google Business Profile and ad accounts are set up in your name. We work inside them with access you can remove at any time.",
  },
];

export const PAGES: Record<string, PagePatch> = {
  home: {
    seo: {
      metaTitle: "Best Digital Marketing Agency in Pakistan Since 2008",
      metaDescription: "Islamabad-based digital marketing agency serving all of Pakistan since 2008. SEO, social media, Google Ads, content and websites that bring real leads.",
      focusKeyword: "digital marketing agency in pakistan",
      keywords: "digital marketing agency in Pakistan, SEO services in Pakistan, social media marketing agency Pakistan, digital marketing company Islamabad",
    },
    patch: [
      {
        type: "hero",
        data: {
          text: "Media Linkers is a full-service digital marketing agency in Pakistan. Since 2008 we have helped businesses in Islamabad, Lahore, Karachi and abroad rank on Google, win customers on social media and turn ad spend into sales — with SEO, content, PPC, web design and honest reporting under one roof.",
        },
      },
      { type: "services", data: { title: "Digital marketing services that *grow* revenue", text: "Six services, one team. Start with the one you need today, or combine them into a complete growth plan." } },
      {
        type: "statement",
        data: {
          text: "We’re a team of SEO specialists, content writers, ad managers, designers and developers who have been growing businesses online since 2008 — with strategies tied to leads and sales, not likes and vanity metrics.",
          cta: { label: "More about us", href: "/about-us" },
        },
      },
      { type: "stats", data: { title: "Results we *deliver*", text: "Totals from the client accounts in our case studies, read straight from Google Search Console.", items: VERIFIED_STATS.slice(0, 4) } },
      { type: "process", data: { title: "How we grow your *business*", steps: PROCESS } },
      { type: "industries", data: { text: "From online stores to clinics and law firms, we know what makes customers buy in your market." } },
      { type: "faq", data: { title: "Digital marketing *questions*, answered", items: GENERAL_FAQS } },
      { type: "blog", data: { title: "SEO and marketing *insights*", text: "Practical guides from our team on SEO, social media, ads and websites." } },
      { type: "cta", data: { ...CTA_FIX, title: "Ready to *grow* your business?", text: "Book a free 30-minute strategy call with a specialist. You’ll leave with a clear plan, whether you hire us or not." } },
    ],
    insert: [
      {
        uid: "home-seo-copy",
        before: "faq",
        section: {
          type: "richText",
          data: {
            eyebrow: "Why Media Linkers",
            title: "A digital marketing agency in Pakistan measured by *results*",
            width: "narrow",
            content: `
<p>Most businesses in Pakistan don’t need more marketing jargon. They need more enquiries, more orders and a clear picture of what each rupee brings back. That is what Media Linkers has focused on since 2008: practical digital marketing that turns searches, scrolls and clicks into paying customers.</p>
<h3>Digital marketing services for every stage of growth</h3>
<p>We cover the full journey from being found to being chosen. <a href="/seo-services">SEO services</a> bring steady traffic from Google without paying for every click. <a href="/social-media-marketing">Social media marketing</a> builds trust on Facebook, Instagram, TikTok and LinkedIn. <a href="/ppc-advertising-services-pakistan">Google Ads and Meta ads</a> bring enquiries this week. <a href="/seo-content-writing-service-pakistan">Content writing</a> gives every channel something worth reading, and <a href="/web-design-and-development-services-pakistan">website design and development</a> makes sure visitors turn into leads. <a href="/analytics-reporting">Analytics and reporting</a> ties it all together.</p>
<h3>SEO that brings customers, not just traffic</h3>
<p>Ranking for words nobody buys from is easy. We start with keyword research around buying intent — “price”, “near me”, “best”, “in Lahore” — then fix technical problems, write pages that answer real questions and build authority with genuine links and mentions. We also optimise for AI search, so your brand shows up when people ask ChatGPT, Gemini or Google’s AI Overviews for a recommendation.</p>
<h3>Social media and paid ads that pay for themselves</h3>
<p>Every campaign starts with a goal you can count: calls, WhatsApp messages, form leads or online sales. We set up conversion tracking first, test creatives and audiences, and move budget towards what is working. You see cost per lead and return on ad spend, not just reach and impressions.</p>
<h3>Websites built to rank and convert</h3>
<p>A slow or confusing website wastes every other marketing rupee. We design fast, mobile-first WordPress, Shopify and custom websites with clear calls to action, clean code and on-page SEO built in from day one — the same approach behind e-commerce stores and property portals we have launched for clients.</p>
<h3>Serving Islamabad, Lahore, Karachi and clients worldwide</h3>
<p>Our team works from Islamabad and supports businesses across Pakistan, from local service companies in Rawalpindi to national brands in Lahore and Karachi. We also run SEO and ad campaigns for clients in the USA, UK, UAE, Canada, Australia and Germany. Our <a href="/case-studies">case studies</a> show the numbers from their own Google Search Console accounts.</p>
<h3>How working with us feels</h3>
<ul>
<li><strong>One point of contact</strong> who knows your business and answers on WhatsApp.</li>
<li><strong>Monthly targets and reports</strong> in plain English, with a strategy call.</li>
<li><strong>No long lock-in contracts</strong> — we keep clients by getting results.</li>
<li><strong>Everything in your name</strong>: website, domain, analytics and ad accounts.</li>
</ul>
<p>Not sure where to start? <a href="#free-audit">Request a free manual SEO audit</a> and a specialist will send you a prioritised action plan within 24 hours.</p>`,
          },
        },
      },
    ],
  },

  "about-us": {
    seo: {
      metaTitle: "About Media Linkers, a Digital Marketing Agency Since 2008",
      metaDescription: "Meet Media Linkers, an Islamabad digital marketing agency growing businesses across Pakistan and abroad since 2008 with SEO, ads, content and web design.",
      focusKeyword: "about media linkers",
    },
    patch: [
      {
        type: "pageHero",
        data: {
          text: "Since 2008, Media Linkers has helped businesses across Pakistan and abroad get found on Google, win customers on social media and grow sales — with a team of specialists who treat your budget like their own.",
          primaryCta: { label: "Work with us", href: "/contact-us" },
          secondaryCta: { label: "See our results", href: "/case-studies" },
        },
      },
      { type: "statement", data: { text: "Our mission is simple: make digital marketing honest, measurable and profitable for every business we work with — from local startups in Islamabad to international brands." } },
      {
        type: "features",
        data: {
          items: [
            { icon: "award", title: "17+ years of experience", text: "We’ve grown with the internet in Pakistan since 2008, through every Google update and every new platform." },
            { icon: "line-chart", title: "Results first", text: "Every plan is tied to leads, sales and cost per customer — not likes, reach or vanity metrics." },
            { icon: "eye", title: "Full transparency", text: "Plain-English monthly reports, honest advice and no long lock-in contracts." },
            { icon: "users", title: "Specialists, not generalists", text: "SEO, content, social, ads, design and development each handled by people who do only that." },
            { icon: "zap", title: "Ahead of search changes", text: "AI search optimisation (AEO and GEO), Core Web Vitals and modern web stacks are part of our everyday work." },
            { icon: "handshake", title: "Built for your budget", text: "Packages for startups to enterprises, priced in PKR or USD, with clear deliverables." },
          ],
        },
      },
      { type: "stats", data: { title: "Results we *deliver*", text: "Totals from the client accounts in our case studies.", items: VERIFIED_STATS.slice(0, 4) } },
      { type: "process", data: { steps: PROCESS } },
      { type: "cta", data: { ...CTA_FIX } },
    ],
    insert: [
      {
        uid: "about-story",
        before: "features",
        section: {
          type: "richText",
          data: {
            eyebrow: "Our story",
            title: "Growing businesses online since *2008*",
            width: "narrow",
            content: `
<p>Media Linkers started in 2008, when most businesses in Pakistan still saw the internet as an extra. We believed then what is obvious now: customers look online first, and the businesses that show up — on Google, on social media and in AI answers — win the sale.</p>
<p>Over seventeen years we have grown from a small SEO team into a full-service digital marketing agency in Islamabad, with specialists in search engine optimisation, content writing, social media, paid advertising, web design and development, and analytics. We have worked with local service businesses, e-commerce stores, clinics, property portals, manufacturers and B2B companies in Pakistan, the USA, the UK, the UAE, Canada, Australia and Germany.</p>
<h3>What we believe</h3>
<ul>
<li><strong>Marketing should pay for itself.</strong> If a channel doesn’t bring customers, we say so and move the budget.</li>
<li><strong>Good SEO is good for people.</strong> Fast pages, clear answers and honest content rank because they help.</li>
<li><strong>Clients should own everything.</strong> Your website, data and ad accounts stay in your name.</li>
<li><strong>Results should be verifiable.</strong> That’s why our <a href="/case-studies">case studies</a> show screenshots from clients’ own Google Search Console accounts.</li>
</ul>
<p>Whether you need your first website or want to scale a store that already sells, we’d like to hear what you’re building. <a href="/contact-us">Get in touch</a> for a free strategy call.</p>`,
          },
        },
      },
    ],
  },

  services: {
    seo: {
      metaTitle: "Digital Marketing Services in Pakistan for Every Business",
      metaDescription: "SEO, social media marketing, Google & Meta ads, content writing, web design and analytics in Pakistan. One team, clear pricing and measurable results.",
      focusKeyword: "digital marketing services in pakistan",
    },
    patch: [
      {
        type: "pageHero",
        data: {
          title: "Digital marketing services in *Pakistan*",
          text: "SEO, social media, paid ads, content, websites and analytics — pick one service or combine them into a complete growth plan. Every service is run by specialists and measured by leads and sales.",
        },
      },
      { type: "process", data: { steps: PROCESS } },
      {
        type: "faq",
        data: {
          items: [
            GENERAL_FAQS[0],
            GENERAL_FAQS[2],
            { q: "Can I combine SEO, social media and ads?", a: "Yes, and it usually works better. SEO and content build long-term traffic, ads bring quick enquiries, and remarketing on social media brings back visitors who didn’t buy the first time. One team means one strategy and one report." },
            GENERAL_FAQS[1],
            GENERAL_FAQS[4],
            GENERAL_FAQS[7],
          ],
        },
      },
    ],
    insert: [
      {
        uid: "services-guide",
        before: "faq",
        section: {
          type: "richText",
          data: {
            eyebrow: "Choosing a service",
            title: "Which digital marketing service does your business *need*?",
            width: "narrow",
            content: `
<p>The right mix depends on how people buy what you sell. Here is how we usually think about it with new clients.</p>
<h3>You want customers from Google</h3>
<p>Start with <a href="/seo-services">SEO services</a>. If you serve a city or area, add <a href="/seo-services/local-seo">local SEO</a> so you appear in Google Maps. Online stores benefit most from <a href="/seo-services/ecommerce-seo">e-commerce SEO</a>.</p>
<h3>You need enquiries quickly</h3>
<p><a href="/ppc-advertising-services-pakistan">PPC advertising</a> on Google and Meta puts you in front of buyers within days. We set up tracking first, so you know your cost per lead from week one.</p>
<h3>People find you, but don’t trust you yet</h3>
<p>A professional <a href="/web-design-and-development-services-pakistan">website</a>, strong <a href="/seo-content-writing-service-pakistan">content</a> and an active <a href="/social-media-marketing">social media presence</a> give people reasons to choose you over a cheaper competitor.</p>
<h3>You’re spending, but can’t see what works</h3>
<p><a href="/analytics-reporting">Analytics and reporting</a> connects GA4, Search Console, ads and your CRM, so every decision is based on sales, not guesses.</p>
<p>Still unsure? <a href="#free-audit">Request a free audit</a> and we’ll recommend the order that makes sense for your budget.</p>`,
          },
        },
      },
    ],
  },

  pricing: {
    seo: {
      metaTitle: "Digital Marketing Packages and Pricing in Pakistan",
      metaDescription: "Transparent SEO and social media marketing packages in Pakistan, priced monthly with clear deliverables and no hidden fees. Compare plans or ask for a quote.",
      focusKeyword: "digital marketing packages in pakistan",
    },
    patch: [
      { type: "pageHero", data: { title: "Digital marketing *packages* and pricing", text: "Monthly SEO and social media packages with clear deliverables and no hidden fees. Ad budgets are paid directly to Google or Meta. Need something custom? We’ll build a plan around your goals." } },
      {
        type: "faq",
        data: {
          items: [
            { q: "Are there any setup fees or hidden charges?", a: "No. The package price covers the work listed in the package. Ad spend for Google or Meta campaigns is paid by you directly to the platform, so you always see exactly where that money goes." },
            { q: "Is there a minimum contract?", a: "We recommend at least three months for SEO because results build over time, but there are no long lock-in contracts. You can stop with a month’s notice." },
            { q: "Can I change my package later?", a: "Yes. You can upgrade, downgrade or add services at the start of any month as your business grows." },
            { q: "Do you offer pricing in USD for clients outside Pakistan?", a: "Yes. International clients can be billed in USD, and we work with businesses in the USA, UK, UAE, Canada, Australia and Germany." },
            { q: "What if I need a service that isn’t listed?", a: "Ask us. Website projects, content-only plans and custom campaigns are quoted after a short call about your goals." },
            GENERAL_FAQS[6],
          ],
        },
      },
      { type: "cta", data: { ...CTA_FIX } },
    ],
  },

  "seo-packages": {
    seo: {
      metaTitle: "Affordable Monthly SEO Packages in Pakistan",
      metaDescription: "Affordable monthly SEO packages in Pakistan with keyword research, on-page and technical SEO, content and quality backlinks. Clear deliverables, no lock-in.",
      focusKeyword: "seo packages in pakistan",
    },
    patch: [
      { type: "pageHero", data: { title: "SEO packages in *Pakistan*", text: "Monthly SEO plans with keyword research, technical fixes, content and link building included. Pick the plan that matches your competition and growth goals — every one comes with monthly reporting." } },
      {
        type: "faq",
        data: {
          items: [
            { q: "Which SEO package is right for my business?", a: "Local businesses targeting one city usually start with the entry plan. Businesses competing nationally or running an online store need the mid or premium plan for more content and links. The free audit tells you which fits." },
            { q: "How long before an SEO package shows results?", a: "Most websites see clear movement in 2–4 months and strong results in 6–12 months. Competitive keywords take longer; low-competition local terms can move within weeks." },
            { q: "Do SEO packages include content writing and backlinks?", a: "Yes. Every package includes on-page optimisation and content, and the higher plans include more articles and quality backlinks from relevant websites. We never use spammy link networks." },
            { q: "Do you guarantee first-page rankings?", a: "No honest agency can guarantee rankings, because Google decides. We commit to the work, the targets and full transparency — and our case studies show what that has delivered." },
            { q: "Do your SEO packages cover AI search?", a: "Yes. We structure content and schema so your pages can be cited by Google AI Overviews, ChatGPT and other AI assistants." },
          ],
        },
      },
      { type: "cta", data: { ...CTA_FIX } },
    ],
  },

  "smm-packages": {
    seo: {
      metaTitle: "Social Media Marketing Packages in Pakistan",
      metaDescription: "Social media marketing packages in Pakistan for Facebook, Instagram, TikTok and LinkedIn: content, posting, community management and ads, priced monthly.",
      focusKeyword: "social media marketing packages in pakistan",
    },
    patch: [
      { type: "pageHero", data: { title: "Social media marketing *packages*", text: "Monthly plans for Facebook, Instagram, TikTok and LinkedIn — content calendars, designed posts and reels, community management and ad management, with a report every month." } },
      { type: "cta", data: { ...CTA_FIX } },
    ],
  },

  "contact-us": {
    seo: {
      metaTitle: "Contact Media Linkers for a Free Digital Marketing Proposal",
      metaDescription: "Contact Media Linkers in Islamabad for SEO, social media, Google Ads and web design. Free consultation and proposal; we reply within one business day.",
      focusKeyword: "contact digital marketing agency",
    },
    patch: [
      { type: "contact", data: { title: "Let’s talk about your *growth*", text: "Tell us about your business and goals. A specialist will reply within one business day with ideas and a clear proposal — no obligation." } },
      { type: "faq", data: { items: [GENERAL_FAQS[4], GENERAL_FAQS[1], GENERAL_FAQS[6], { q: "What happens after I send the form?", a: "A specialist reviews your website and goals, then contacts you by email or WhatsApp to book a short call. After the call you receive a written proposal with scope, timeline and price." }] } },
    ],
  },

  faqs: {
    seo: {
      metaTitle: "Digital Marketing and SEO FAQs Answered by Our Experts",
      metaDescription: "Answers about SEO, social media marketing, Google Ads, websites, pricing and results from the Media Linkers team in Pakistan.",
      focusKeyword: "digital marketing faqs",
    },
    patch: [
      { type: "pageHero", data: { text: "Straight answers about SEO, social media, ads, websites, pricing and how we work. Can’t find yours? Ask us on WhatsApp." } },
      { type: "faq", nth: 0, data: { title: "General", items: GENERAL_FAQS } },
      {
        type: "faq",
        nth: 1,
        data: {
          title: "SEO",
          items: [
            { q: "What makes your SEO services different?", a: "We combine technical SEO, content and authority building with conversion tracking, so the goal is enquiries and sales, not just rankings. We also optimise for AI search (AEO and GEO)." },
            { q: "How long does SEO take to show results?", a: "Clear movement usually comes in 2–4 months and strong results in 6–12 months, depending on competition and the state of your website." },
            { q: "Do you offer local SEO for my city?", a: "Yes. Local SEO gets your business into Google Maps and “near me” searches through Google Business Profile optimisation, reviews, citations and location pages." },
            { q: "Can you do SEO for an online store?", a: "Yes. E-commerce SEO for Shopify and WooCommerce covers category structure, product pages, schema, site speed and content that ranks for buying searches." },
            { q: "Do you build backlinks?", a: "Yes, through real outreach, digital PR and relevant websites. We never use private blog networks or spam that can get a site penalised." },
          ],
        },
      },
      { type: "cta", data: { ...CTA_FIX } },
    ],
  },

  "case-studies": {
    seo: {
      metaTitle: "SEO and Digital Marketing Case Studies with Real Results",
      metaDescription: "Real client results: 850K+ organic clicks and 90M+ Google impressions across 6 countries. SEO, local SEO, AI visibility and web development case studies.",
      focusKeyword: "seo case studies",
    },
    patch: [{ type: "cta", data: { ...CTA_FIX } }],
  },

  blog: {
    seo: {
      metaTitle: "SEO and Digital Marketing Blog: Guides, Tips and Trends",
      metaDescription: "Practical SEO, social media, Google Ads and website guides from the Media Linkers team, written for businesses in Pakistan and beyond.",
      focusKeyword: "digital marketing blog",
    },
    patch: [{ type: "pageHero", data: { text: "Practical guides on SEO, AI search, social media, Google Ads and websites — written by the specialists who do the work every day." } }],
  },
};
