import type { ServiceCopy } from "./types";

export const SUB_WEB_PPC: Record<string, ServiceCopy> = {
  /* --------------------------------------------------------------- Web */
  "wordpress-development": {
    excerpt: "Fast, secure, SEO-ready WordPress websites you can update yourself.",
    heroText: "Our WordPress development services build fast, secure and SEO-ready websites for businesses in Pakistan and abroad. We design custom themes, avoid plugin bloat and set everything up so your team can update pages, blogs and offers without calling a developer.",
    content: `<p><strong>WordPress powers a huge share of the web for a reason:</strong> it is flexible, SEO-friendly and easy to manage — when it is built properly.</p><ul><li>Custom, lightweight themes instead of heavy page builders</li><li>Speed and Core Web Vitals optimised</li><li>Security hardening and backups</li><li>Easy editing for your team</li></ul>`,
    bodyTitle: "WordPress development built for speed and *growth*",
    body: `
<p>Many WordPress sites are slow because they are built on bloated themes with dozens of plugins. We build lean WordPress websites that load fast, rank well and are easy to maintain.</p>
<h2>What we build</h2>
<ul>
<li><strong>Business and corporate websites</strong> with service pages, case studies and lead forms.</li>
<li><strong>Blogs and content websites</strong> with clean structure for SEO.</li>
<li><strong>WooCommerce stores</strong> — see our <a href="/web-design-and-development-services-pakistan/ecommerce-website-development">e-commerce development</a>.</li>
<li><strong>Custom functionality</strong> — booking, listings, calculators, multilingual content and integrations.</li>
</ul>
<h2>Built-in SEO and performance</h2>
<p>Every site includes SEO-friendly URLs, schema, XML sitemaps, image optimisation and caching, plus Google Analytics and Search Console setup. We test on real phones to make sure pages load fast on mobile data.</p>
<h2>Redesigns and migrations</h2>
<p>Moving to WordPress or redesigning an existing site? We migrate content, keep URLs or set up redirects and protect your rankings. After launch, our <a href="/web-design-and-development-services-pakistan/website-maintenance">maintenance plans</a> keep WordPress, themes and plugins updated and secure.</p>`,
    faqs: [
      { q: "How long does a WordPress website take to build?", a: "A typical business website takes 2–4 weeks from design approval, depending on pages and features." },
      { q: "Will I be able to edit the website myself?", a: "Yes. We build with an easy editor and train your team to update pages, posts and media." },
      { q: "Do you use page builders like Elementor?", a: "Only when it suits the project. For speed we prefer lightweight custom themes and the block editor." },
      { q: "Is SEO included?", a: "Yes. Every WordPress site launches with technical SEO, schema, sitemaps and on-page basics in place." },
      { q: "Can you fix or speed up my existing WordPress site?", a: "Yes. We audit plugins, themes, hosting and images and fix speed, security and SEO issues." },
    ],
    seo: { metaTitle: "Custom WordPress Development Services in Pakistan", metaDescription: "WordPress development services in Pakistan: custom, fast and secure WordPress websites with SEO built in, easy editing and ongoing support.", focusKeyword: "wordpress development services", keywords: "WordPress developer Pakistan, WordPress website design, custom WordPress theme, WordPress development company" },
  },

  "ecommerce-website-development": {
    excerpt: "Shopify and WooCommerce stores with local payments, couriers and SEO built in.",
    heroText: "Our e-commerce website development services build online stores that are fast, easy to manage and built to sell. We develop Shopify and WooCommerce stores with JazzCash, Easypaisa and card payments, courier integrations, cash-on-delivery workflows and e-commerce SEO from day one.",
    content: `<p><strong>An online store should make buying effortless.</strong> Every extra second or confusing step loses orders.</p><ul><li>Shopify or WooCommerce, chosen for your needs</li><li>Local payment gateways and cash on delivery</li><li>Courier, inventory and WhatsApp integrations</li><li>Product pages optimised for Google</li></ul>`,
    bodyTitle: "E-commerce websites built to *sell*",
    body: `
<p>An e-commerce website is a sales system, not a brochure. We plan the catalogue, checkout and integrations around how your customers buy — including the realities of cash on delivery and courier logistics in Pakistan.</p>
<h2>What’s included</h2>
<ul>
<li><strong>Store design</strong> — branded, mobile-first home, collection, product, cart and checkout pages.</li>
<li><strong>Payments</strong> — JazzCash, Easypaisa, bank cards, bank transfer and cash on delivery.</li>
<li><strong>Shipping and couriers</strong> — rates, zones and integrations with leading Pakistani couriers.</li>
<li><strong>Product setup</strong> — categories, variants, filters and product imports.</li>
<li><strong>Marketing setup</strong> — GA4 e-commerce tracking, Meta Pixel, Google Merchant Center and email capture.</li>
<li><strong>SEO foundations</strong> — clean structure, product schema and fast loading.</li>
</ul>
<h2>Shopify or WooCommerce?</h2>
<p>Shopify is quicker to launch and needs less technical upkeep; WooCommerce gives more control and lower monthly costs. We recommend the right platform after understanding your catalogue, budget and growth plans.</p>
<h2>Stores we’ve built</h2>
<p>Recent builds include the Khan Baba and Misali Foods online stores — see our <a href="/case-studies">case studies</a>. After launch we can grow sales with <a href="/seo-services/ecommerce-seo">e-commerce SEO</a> and <a href="/ppc-advertising-services-pakistan/google-shopping-ads">Google Shopping ads</a>.</p>`,
    faqs: [
      { q: "Which payment methods can you integrate?", a: "JazzCash, Easypaisa, debit and credit cards through local gateways, bank transfer and cash on delivery." },
      { q: "Can you connect my store to couriers?", a: "Yes. We integrate with popular Pakistani courier services for booking and tracking where APIs or apps are available." },
      { q: "How long does it take to build an online store?", a: "Usually 4–8 weeks, depending on design, number of products and integrations." },
      { q: "Can you migrate my store from another platform?", a: "Yes. We migrate products, customers and orders and set up redirects to protect your rankings." },
      { q: "Do you upload products?", a: "Yes. We can import or upload your catalogue and write SEO-friendly product descriptions." },
    ],
    seo: { metaTitle: "Shopify and WooCommerce Website Development in Pakistan", metaDescription: "E-commerce website development in Pakistan: Shopify and WooCommerce stores with JazzCash, Easypaisa, courier integrations and SEO built in.", focusKeyword: "ecommerce website development", keywords: "ecommerce website development Pakistan, Shopify store development, WooCommerce development, online store design Pakistan" },
  },

  "custom-web-design": {
    excerpt: "Unique UI/UX design built around your brand and your customers, not a template.",
    heroText: "Our custom web design services create websites that look like your brand and nobody else. Our UI/UX designers research your customers, plan the user journey and design every page for clarity, trust and conversions — on mobile first.",
    content: `<p><strong>Templates make every website look the same.</strong> A custom design helps you stand out and guides visitors towards action.</p><ul><li>User research and clear page journeys</li><li>Wireframes and interactive prototypes</li><li>Brand-led visual design</li><li>Design systems developers can build exactly</li></ul>`,
    bodyTitle: "Custom web design and UI/UX that *converts*",
    body: `
<p>Good design is more than looks. It decides whether visitors understand your offer, trust your brand and take the next step. Our design process is built around those outcomes.</p>
<h2>Our UI/UX design process</h2>
<ol>
<li><strong>Research</strong> — your goals, customers, competitors and analytics data.</li>
<li><strong>Information architecture</strong> — sitemap, navigation and page priorities.</li>
<li><strong>Wireframes</strong> — page layouts focused on content and conversion.</li>
<li><strong>Visual design</strong> — typography, colour, imagery and components in your brand style.</li>
<li><strong>Prototype and handover</strong> — clickable prototypes in Figma and a design system for development.</li>
</ol>
<h2>Designed for speed and SEO</h2>
<p>We design with performance in mind — lightweight layouts, sensible image use and clear heading structure — so the finished website is fast and search-friendly. Our <a href="/web-design-and-development-services-pakistan/wordpress-development">development team</a> then builds it pixel-perfect.</p>
<p>Custom design is part of our <a href="/web-design-and-development-services-pakistan">web design and development services</a>.</p>`,
    faqs: [
      { q: "What is the difference between custom and template design?", a: "Template designs are pre-made and shared by many sites. Custom design is created for your brand, content and customers from scratch." },
      { q: "Do you design in Figma?", a: "Yes. We deliver designs and clickable prototypes in Figma, with a component system for developers." },
      { q: "Can you redesign my current website?", a: "Yes. We review analytics and user behaviour, then redesign while keeping what already works." },
      { q: "Do you design mobile apps or dashboards?", a: "Yes, we design web app interfaces and dashboards as well as marketing websites." },
      { q: "How many design revisions are included?", a: "Two rounds of revisions per stage are included, and we work closely with you to get it right." },
    ],
    seo: { metaTitle: "Custom Web Design and UI/UX Services in Pakistan", metaDescription: "Custom web design and UI/UX services in Pakistan: research-led, mobile-first website designs and Figma prototypes built for trust and conversions.", focusKeyword: "custom web design services", keywords: "custom web design Pakistan, UI UX design Pakistan, website redesign, Figma web design" },
  },

  "landing-page-design": {
    excerpt: "High-converting landing pages for Google and Meta ads, launches and lead generation.",
    heroText: "Our landing page design services create focused, fast pages built around one offer and one action. Whether you run Google Ads, Meta ads or a product launch, we design and build landing pages that lower your cost per lead and lift conversion rates.",
    content: `<p><strong>Sending ad traffic to your home page wastes money.</strong> A dedicated landing page that matches the ad converts far better.</p><ul><li>One clear offer and call to action</li><li>Messaging matched to each ad and audience</li><li>Fast loading on mobile</li><li>Tracking and A/B testing ready</li></ul>`,
    bodyTitle: "Landing pages designed to *convert*",
    body: `
<p>A landing page has one job: turning a visitor into a lead or customer. Every element — headline, proof, form and layout — is designed to support that job.</p>
<h2>What makes our landing pages convert</h2>
<ul>
<li><strong>Message match</strong> — the headline repeats the promise of the ad that brought the visitor.</li>
<li><strong>Clear structure</strong> — problem, solution, benefits, proof, FAQs and a strong call to action.</li>
<li><strong>Social proof</strong> — reviews, logos, case results and guarantees.</li>
<li><strong>Short forms and WhatsApp buttons</strong> — fewer fields, more leads.</li>
<li><strong>Speed</strong> — lightweight pages that load quickly on mobile data.</li>
</ul>
<h2>Built for testing</h2>
<p>Each page comes with conversion tracking for GA4, Google Ads and Meta, and we can create variations to A/B test headlines and offers. Our <a href="/seo-content-writing-service-pakistan/copywriting">copywriters</a> and <a href="/ppc-advertising-services-pakistan">PPC team</a> work together on the message.</p>`,
    faqs: [
      { q: "What is a landing page?", a: "A landing page is a standalone page designed for one campaign or offer, usually receiving traffic from ads, with a single call to action." },
      { q: "How quickly can you build a landing page?", a: "Usually within one to two weeks, including copy, design, build and tracking setup." },
      { q: "Can you write the copy too?", a: "Yes. Our copywriters write the page around your offer and audience." },
      { q: "Which platform do you build on?", a: "WordPress, Shopify, custom code or your existing site, depending on what suits your campaign." },
      { q: "Do you set up tracking?", a: "Yes. We connect GA4, Google Ads conversions and the Meta Pixel so you can measure every lead." },
    ],
    seo: { metaTitle: "High-Converting Landing Page Design Services", metaDescription: "Landing page design services: fast, focused pages for Google and Meta ads with message match, social proof and tracking that lower your cost per lead.", focusKeyword: "landing page design services", keywords: "landing page design, high converting landing pages, PPC landing pages, landing page designer Pakistan" },
  },

  "website-maintenance": {
    excerpt: "Monthly updates, backups, security, speed checks and fixes so your website stays online and fast.",
    heroText: "Our website maintenance services keep your site secure, fast and up to date every month. We handle WordPress and plugin updates, daily backups, security monitoring, uptime checks, small content changes and fixes — so you never have to worry about your website breaking.",
    content: `<p><strong>An unmaintained website gets slower, less secure and eventually breaks.</strong> Regular care prevents expensive emergencies.</p><ul><li>Core, theme and plugin updates</li><li>Daily backups and fast restores</li><li>Security monitoring and malware removal</li><li>Small content edits included</li></ul>`,
    bodyTitle: "Website maintenance and support *plans*",
    body: `
<p>Websites need ongoing care, like any business system. Our maintenance plans cover the technical work and give you a team to call when something needs changing.</p>
<h2>What’s included</h2>
<ul>
<li><strong>Updates</strong> — WordPress core, themes, plugins and Shopify apps, tested before going live.</li>
<li><strong>Backups</strong> — daily off-site backups with quick restores.</li>
<li><strong>Security</strong> — firewall, malware scanning, login protection and SSL monitoring.</li>
<li><strong>Uptime and speed</strong> — monitoring with alerts, plus regular Core Web Vitals checks.</li>
<li><strong>Content changes</strong> — text, image, price and page updates each month.</li>
<li><strong>Monthly report</strong> — what was updated, fixed and recommended.</li>
</ul>
<h2>Hacked or broken website?</h2>
<p>If your site has been hacked, shows errors or has stopped working, we can clean, repair and secure it — then put it on a maintenance plan so it doesn’t happen again.</p>
<p>Maintenance is part of our <a href="/web-design-and-development-services-pakistan">web design and development services</a>, and pairs well with <a href="/seo-services/technical-seo">technical SEO</a>.</p>`,
    faqs: [
      { q: "What does website maintenance include?", a: "Updates, backups, security monitoring, uptime and speed checks, small content changes and a monthly report." },
      { q: "Do you maintain websites you didn’t build?", a: "Yes. We review the site first, fix urgent issues, then maintain it like our own." },
      { q: "Can you fix a hacked website?", a: "Yes. We remove malware, restore clean files, close security holes and request removal of Google warnings." },
      { q: "Do you maintain Shopify stores?", a: "Yes. We manage apps, theme updates, content changes and performance for Shopify stores." },
      { q: "How fast do you respond to problems?", a: "Urgent issues such as downtime are handled as a priority, usually the same business day." },
    ],
    seo: { metaTitle: "Website Maintenance and Support Plans in Pakistan", metaDescription: "Website maintenance services in Pakistan: updates, daily backups, security, uptime monitoring, speed checks and content changes on monthly plans.", focusKeyword: "website maintenance services", keywords: "website maintenance Pakistan, WordPress maintenance, website support plans, hacked website repair" },
  },

  /* --------------------------------------------------------------- PPC */
  "google-ads-management": {
    excerpt: "Search, Performance Max and YouTube campaigns managed by Google Ads specialists for leads and sales.",
    heroText: "Our Google Ads management services put your business in front of people searching for what you sell — right when they are ready to buy. Our specialists build and optimise Search, Performance Max, Display and YouTube campaigns with full conversion tracking, so every rupee is measured.",
    content: `<p><strong>Google Ads captures demand that already exists.</strong> People searching “… near me” or “… price in Pakistan” are close to buying.</p><ul><li>High-intent keywords and smart negative lists</li><li>Ads and extensions that win the click</li><li>Conversion tracking for forms, calls and WhatsApp</li><li>Weekly optimisation of bids and budgets</li></ul>`,
    bodyTitle: "Google Ads management that captures *ready-to-buy* customers",
    body: `
<p>Google Ads can be your fastest source of leads or your biggest waste of money. The difference is in the setup and the weekly management.</p>
<h2>What our Google Ads management includes</h2>
<ul>
<li><strong>Account audit or setup</strong> — structure, settings, billing and access in your name.</li>
<li><strong>Keyword research</strong> — buying-intent keywords, match types and negative keyword lists.</li>
<li><strong>Campaign build</strong> — Search, Performance Max, Display, YouTube and Demand Gen as needed.</li>
<li><strong>Ad copy and assets</strong> — headlines, descriptions, sitelinks, call and image assets.</li>
<li><strong>Conversion tracking</strong> — GA4, Google Tag Manager, calls, WhatsApp and enhanced conversions.</li>
<li><strong>Optimisation</strong> — bids, budgets, search terms, audiences and landing pages every week.</li>
<li><strong>Reporting</strong> — cost per lead, conversion rate and return on ad spend each month.</li>
</ul>
<h2>Google Ads for local and national businesses</h2>
<p>We run campaigns for clinics, schools, real estate, B2B suppliers, e-commerce stores and service businesses — targeting a single area of Islamabad or the whole country, as well as international markets.</p>
<p>For online stores, add <a href="/ppc-advertising-services-pakistan/google-shopping-ads">Google Shopping ads</a>; to win back visitors, add <a href="/ppc-advertising-services-pakistan/remarketing">remarketing</a>. Google Ads is part of our <a href="/ppc-advertising-services-pakistan">PPC advertising services</a>.</p>`,
    faqs: [
      { q: "How much should I spend on Google Ads?", a: "It depends on your industry’s cost per click and lead goals. We recommend a test budget first, then scale campaigns that deliver a profitable cost per lead." },
      { q: "Is ad spend included in your management fee?", a: "No. Ad spend is paid directly to Google from your account; our fee covers management." },
      { q: "How soon will I get leads from Google Ads?", a: "Often within days of launch, with performance improving over the first 4–8 weeks of optimisation." },
      { q: "Can you take over my existing Google Ads account?", a: "Yes. We audit the account, fix tracking and wasted spend, and keep your history intact." },
      { q: "Do you run YouTube ads?", a: "Yes. YouTube campaigns run through Google Ads for awareness, consideration and remarketing." },
    ],
    seo: { metaTitle: "Google Ads Management Services in Pakistan by PPC Experts", metaDescription: "Google Ads management in Pakistan: Search, Performance Max and YouTube campaigns with conversion tracking, managed weekly for more leads at lower cost.", focusKeyword: "google ads management services", keywords: "Google Ads agency Pakistan, Google Ads expert, PPC management, Google Ads services Islamabad" },
  },

  "facebook-instagram-ads": {
    excerpt: "Meta ads on Facebook and Instagram for messages, leads and online sales — tracked properly.",
    heroText: "Our Facebook and Instagram ads management turns scrolling into sales. We plan audiences, design scroll-stopping creatives, set up the Meta Pixel and Conversions API, and optimise campaigns for WhatsApp messages, leads and purchases — not just likes.",
    content: `<p><strong>Meta ads reach almost every online customer in Pakistan.</strong> The key is the right audience, creative and tracking.</p><ul><li>Click-to-WhatsApp, Messenger and lead campaigns</li><li>Sales campaigns optimised for purchases</li><li>Creative testing with images, carousels and reels</li><li>Pixel and Conversions API set up correctly</li></ul>`,
    bodyTitle: "Facebook and Instagram ads that turn scrolling into *sales*",
    body: `
<p>Meta’s algorithm is powerful, but only when it is given good signals: accurate conversion data, strong creatives and a clear offer. We provide all three.</p>
<h2>What’s included</h2>
<ul>
<li><strong>Strategy</strong> — objectives, audiences, offers and funnel stages.</li>
<li><strong>Tracking</strong> — Meta Pixel, Conversions API and event setup for leads, messages and purchases.</li>
<li><strong>Creatives</strong> — images, carousels, short videos and reels designed for each placement.</li>
<li><strong>Campaigns</strong> — awareness, traffic, engagement, lead, message and sales campaigns, including Advantage+.</li>
<li><strong>Optimisation</strong> — creative testing, audience refinement and budget shifts every week.</li>
<li><strong>Reporting</strong> — cost per message, lead or purchase and return on ad spend.</li>
</ul>
<h2>Campaigns that work in Pakistan</h2>
<p>Click-to-WhatsApp ads are often the lowest-cost lead source for local businesses, while instant forms suit real estate, education and services, and catalogue sales campaigns suit e-commerce. We test and scale whatever brings customers at the best cost.</p>
<p>Meta ads are part of our <a href="/ppc-advertising-services-pakistan">PPC services</a> and work hand in hand with our <a href="/social-media-marketing">social media marketing</a>.</p>`,
    faqs: [
      { q: "What is the minimum budget for Facebook ads?", a: "You can start small. We usually recommend a test budget for two to four weeks to learn your cost per lead before scaling." },
      { q: "Do you design the ad creatives?", a: "Yes. Our designers create images, carousels and short videos for each campaign and placement." },
      { q: "Can you run WhatsApp ads?", a: "Yes. Click-to-WhatsApp campaigns are one of the most effective formats for Pakistani businesses." },
      { q: "Why do my ads get clicks but no sales?", a: "Usually because of tracking, targeting, offer or landing page issues. Our audit finds where the funnel breaks." },
      { q: "Is ad spend included?", a: "No. Ad spend is paid directly to Meta; our fee covers strategy, creatives, management and reporting." },
    ],
    seo: { metaTitle: "Facebook and Instagram Ads Management by a Meta Ads Agency", metaDescription: "Facebook and Instagram ads management in Pakistan: WhatsApp, lead and sales campaigns with Pixel and Conversions API tracking and weekly optimisation.", focusKeyword: "facebook ads management", keywords: "Facebook ads agency Pakistan, Instagram ads, Meta ads management, WhatsApp ads, Facebook ads expert" },
  },

  "google-shopping-ads": {
    excerpt: "Product listing ads and Merchant Center feeds that put your products at the top of Google.",
    heroText: "Our Google Shopping ads management puts your products — with image, price and store name — at the top of Google search. We set up and optimise Google Merchant Center, product feeds and Shopping or Performance Max campaigns for profitable online sales.",
    content: `<p><strong>Shopping ads show buyers your product before they click.</strong> That makes the traffic highly qualified.</p><ul><li>Merchant Center setup and feed fixes</li><li>Optimised product titles and attributes</li><li>Shopping and Performance Max campaigns</li><li>Bidding by product profitability</li></ul>`,
    bodyTitle: "Google Shopping ads that put your products *first*",
    body: `
<p>Google Shopping campaigns depend on your product feed. Better titles, images and attributes mean more impressions for the right searches and lower costs.</p>
<h2>What’s included</h2>
<ul>
<li><strong>Merchant Center setup</strong> — account, verification, shipping and tax settings, policy fixes.</li>
<li><strong>Feed optimisation</strong> — titles, descriptions, categories, GTINs and custom labels.</li>
<li><strong>Campaigns</strong> — Standard Shopping and Performance Max structured by product groups and margins.</li>
<li><strong>Free listings</strong> — getting your products into Google’s free shopping results too.</li>
<li><strong>Optimisation and reporting</strong> — search terms, bids, product performance and return on ad spend.</li>
</ul>
<h2>Works best with e-commerce SEO</h2>
<p>Shopping ads bring sales today, while <a href="/seo-services/ecommerce-seo">e-commerce SEO</a> builds free traffic over time. Together with <a href="/ppc-advertising-services-pakistan/remarketing">remarketing</a>, they form a complete growth system for online stores. Shopping ads are part of our <a href="/ppc-advertising-services-pakistan">PPC services</a>.</p>`,
    faqs: [
      { q: "Are Google Shopping ads available in Pakistan?", a: "Availability depends on the target country and Google’s current policies. We check eligibility for your target market and set up campaigns where Shopping and Performance Max are supported." },
      { q: "What do I need to run Shopping ads?", a: "An online store with product pages, a Google Merchant Center account and a product feed. We set up and optimise the feed." },
      { q: "Can you fix Merchant Center disapprovals?", a: "Yes. We fix policy, feed and website issues that cause product disapprovals or account suspensions." },
      { q: "Do you work with Shopify and WooCommerce stores?", a: "Yes. We connect feeds from Shopify, WooCommerce and most e-commerce platforms." },
      { q: "How do you measure Shopping ad success?", a: "By sales and return on ad spend, using GA4 e-commerce and Google Ads conversion tracking." },
    ],
    seo: { metaTitle: "Google Shopping Ads Management for Product Listings", metaDescription: "Google Shopping ads management: Merchant Center setup, product feed optimisation and Shopping or Performance Max campaigns for profitable online sales.", focusKeyword: "google shopping ads management", keywords: "Google Shopping ads, Merchant Center setup, product feed optimisation, Performance Max for ecommerce" },
  },

  remarketing: {
    excerpt: "Bring back visitors who didn’t buy with remarketing on Google, YouTube, Facebook and Instagram.",
    heroText: "Most visitors leave without buying. Our remarketing and retargeting services bring them back with tailored ads on Google, YouTube, Facebook and Instagram — reminding them of the products they viewed and the reasons to choose you.",
    content: `<p><strong>Remarketing reaches people who already know you.</strong> That is why it usually delivers the lowest cost per sale of any campaign.</p><ul><li>Audiences built from website visitors and customers</li><li>Dynamic ads showing the exact products viewed</li><li>Frequency caps so ads never annoy</li><li>Cross-channel on Google and Meta</li></ul>`,
    bodyTitle: "Remarketing that brings visitors *back* to buy",
    body: `
<p>Remarketing (also called retargeting) shows ads to people who have visited your website, watched your videos or engaged with your social pages. It keeps your brand in front of warm prospects until they are ready.</p>
<h2>What’s included</h2>
<ul>
<li><strong>Audience setup</strong> — website visitors, cart abandoners, past customers, video viewers and social engagers.</li>
<li><strong>Dynamic product ads</strong> — showing each person the products they viewed, from your catalogue.</li>
<li><strong>Sequenced messaging</strong> — reminders, reviews, offers and urgency at the right time.</li>
<li><strong>Cross-platform campaigns</strong> — Google Display, YouTube, Facebook and Instagram.</li>
<li><strong>Frequency control</strong> — limits so your brand stays welcome, not annoying.</li>
</ul>
<h2>Privacy-friendly tracking</h2>
<p>We set up remarketing with GA4, Google Ads and the Meta Pixel and Conversions API, following platform policies and consent requirements for international audiences.</p>
<p>Remarketing works best combined with <a href="/ppc-advertising-services-pakistan/google-ads-management">Google Ads</a> and <a href="/ppc-advertising-services-pakistan/facebook-instagram-ads">Meta ads</a> that bring new visitors. It is part of our <a href="/ppc-advertising-services-pakistan">PPC services</a>.</p>`,
    faqs: [
      { q: "What is remarketing?", a: "Remarketing shows ads to people who have already visited your website or engaged with your brand, encouraging them to come back and buy." },
      { q: "Is remarketing expensive?", a: "Usually not. Audiences are smaller and warmer, so remarketing often has the lowest cost per sale of any campaign." },
      { q: "Can you show visitors the exact products they viewed?", a: "Yes. Dynamic remarketing on Google and Meta shows products from your catalogue based on each visitor’s activity." },
      { q: "Which platforms do you use for remarketing?", a: "Google Display, YouTube, Facebook and Instagram, and LinkedIn for B2B audiences." },
      { q: "Will people find the ads annoying?", a: "We set frequency caps and exclude recent buyers, so ads stay helpful rather than repetitive." },
    ],
    seo: { metaTitle: "Remarketing and Retargeting Services for Google and Meta Ads", metaDescription: "Remarketing and retargeting services on Google, YouTube, Facebook and Instagram: dynamic ads that bring back visitors and lower your cost per sale.", focusKeyword: "remarketing services", keywords: "remarketing services, retargeting ads, dynamic remarketing, Facebook retargeting, Google remarketing" },
  },
};
