import type { IndustrySeed } from "./industries-types";

export const INDUSTRIES_A: IndustrySeed[] = [
  {
    slug: "healthcare-seo",
    title: "Healthcare SEO and Marketing",
    shortTitle: "Healthcare",
    icon: "healthcare",
    order: 1,
    showOnHome: true,
    excerpt: "SEO, Google Maps and patient-focused marketing for hospitals, clinics, labs and healthcare brands.",
    heroEyebrow: "Healthcare SEO",
    heroTitle: "Healthcare SEO that brings *patients*, not just traffic",
    heroText: "Patients search before they book. Our healthcare SEO and marketing helps hospitals, clinics, labs and medical practices appear when people look for treatment, doctors and services nearby — with accurate, trustworthy content that meets Google’s high standards for health information.",
    searchQuery: "best hospital near me",
    searches: ["hospital near me", "clinic near me open now", "best gynecologist in Lahore", "lab test price in Islamabad", "skin specialist near me", "physiotherapy clinic Karachi", "MRI scan cost in Pakistan", "child specialist near me"],
    painsTitle: "Why healthcare marketing is *different*",
    pains: [
      { title: "Google holds health content to a higher standard", text: "Health is a “Your Money or Your Life” topic, so Google rewards accurate content written or reviewed by qualified people.", icon: "shield" },
      { title: "Patients decide locally and fast", text: "Most searches include “near me” or a city name, and people book the clinic with the best map listing and reviews.", icon: "map-pin" },
      { title: "Trust is everything", text: "Doctor profiles, credentials, reviews and clear prices decide whether someone calls you or a competitor.", icon: "star" },
      { title: "Advertising has strict rules", text: "Google and Meta restrict healthcare ads, so campaigns need careful wording and approved targeting.", icon: "settings" },
    ],
    solutionsTitle: "How we grow healthcare *practices*",
    solutions: [
      { title: "Local SEO for every location", text: "Optimised Google Business Profiles, reviews and location pages so each branch ranks in Google Maps.", icon: "map-pin" },
      { title: "Service and treatment pages", text: "Clear pages for every specialty, test and treatment, written for patients and reviewed for accuracy.", icon: "file" },
      { title: "Doctor profiles that build trust", text: "Credentials, experience, timings and booking options with Physician and MedicalClinic schema.", icon: "users" },
      { title: "Compliant Google and Meta ads", text: "Campaigns that bring bookings while following healthcare ad policies.", icon: "target" },
      { title: "Reviews and reputation", text: "A simple system to earn more genuine patient reviews and reply professionally.", icon: "star" },
      { title: "Tracking calls and bookings", text: "Every call, WhatsApp message and appointment request measured, so you know your cost per patient.", icon: "line-chart" },
    ],
    services: ["local-seo", "seo-services", "website-content-writing", "google-ads-management", "technical-seo", "analytics-reporting"],
    whyTitle: "Why hospitals and clinics need *healthcare SEO*",
    content: `<p><strong>Patients compare clinics online before they ever call.</strong> They check Google Maps, read reviews and look at your website to decide whether you are trustworthy.</p><ul><li>Most patients search with “near me” or a city name</li><li>Clinics in the Google Maps top three get most of the calls</li><li>Clear, accurate content builds trust and rankings</li><li>SEO keeps bringing patients without paying for every click</li></ul>`,
    bodyTitle: "Healthcare SEO: a practical guide for clinics and *hospitals*",
    body: `
<p>Healthcare SEO is the work of making a hospital, clinic, lab or medical practice easy to find and easy to trust online. It combines local SEO, high-quality medical content, technical health and reputation management.</p>
<h2>What Google expects from health websites</h2>
<p>Medical content can affect people’s health, so Google’s quality guidelines ask for strong experience, expertise, authoritativeness and trust (E-E-A-T). In practice that means content written or reviewed by qualified professionals, named doctors with credentials, clear contact details, accurate information and no exaggerated claims.</p>
<h2>The healthcare SEO checklist we follow</h2>
<ul>
<li><strong>A page for every service and specialty</strong> — cardiology, dermatology, lab tests, physiotherapy — each answering what patients ask.</li>
<li><strong>Doctor profile pages</strong> with qualifications, experience, languages, timings and booking options.</li>
<li><strong>Location pages</strong> for each branch with maps, directions, parking and opening hours.</li>
<li><strong>Google Business Profile</strong> for each location, with categories, services, photos and regular posts.</li>
<li><strong>Structured data</strong> such as MedicalClinic, Physician and FAQ schema.</li>
<li><strong>Fast, mobile-friendly pages</strong>, because most patients search on their phones.</li>
</ul>
<h2>Advertising for healthcare</h2>
<p>Google Ads and Meta ads can fill appointment slots quickly, but healthcare is a restricted category. We write ads and landing pages that follow platform policies, avoid sensitive targeting and focus on services, availability and trust.</p>
<h2>Our healthcare experience</h2>
<p>We have run SEO and Google Business Profile campaigns for an urgent care clinic in Las Vegas, a neurology clinic in Illinois, a mental health clinic in Cleveland, a reproductive health clinic and a medical billing company in the USA — see the <a href="/case-studies">case studies</a>. The same principles work for hospitals and clinics in Islamabad, Lahore, Karachi and across Pakistan.</p>`,
    caseStudyMatch: "clinic, health, medical, care, neurology",
    faqs: [
      { q: "What is healthcare SEO?", a: "Healthcare SEO helps hospitals, clinics and medical practices rank on Google and Google Maps for the treatments, doctors and services patients search for, using local SEO, accurate content and technical optimisation." },
      { q: "How long does SEO take for a clinic?", a: "Google Maps improvements can show within weeks. Competitive treatments and cities usually take 3–6 months for strong rankings." },
      { q: "Can you run Google Ads for medical services?", a: "Yes. We run healthcare campaigns that follow Google and Meta ad policies, with landing pages built for bookings." },
      { q: "Who writes the medical content?", a: "Our writers create patient-friendly content based on your doctors’ input, and we recommend each page is reviewed by a qualified professional before publishing." },
      { q: "Do you work with hospitals with several branches?", a: "Yes. We set up and optimise a Google Business Profile and a location page for each branch." },
    ],
    seo: { metaTitle: "Healthcare SEO and Medical Marketing Services in Pakistan", metaDescription: "Healthcare SEO and marketing for hospitals, clinics and labs: Google Maps, patient-friendly content, compliant ads and reviews that bring more bookings.", focusKeyword: "healthcare seo", keywords: "healthcare SEO, medical SEO, hospital marketing, clinic SEO, healthcare digital marketing Pakistan" },
  },

  {
    slug: "seo-for-doctors",
    title: "SEO for Doctors",
    shortTitle: "Doctors",
    icon: "users",
    order: 2,
    showOnHome: false,
    excerpt: "Help patients find and choose you: local SEO, doctor profiles and reviews for doctors and specialists.",
    heroEyebrow: "SEO for doctors",
    heroTitle: "SEO for *doctors* who want more patient bookings",
    heroText: "When patients search for a specialist, they choose from the first few names they see. Our SEO for doctors gets your practice into Google Maps, builds a profile patients trust and turns searches into appointments — for consultants, GPs and specialists in Pakistan and abroad.",
    searchQuery: "skin specialist near me",
    searches: ["dermatologist near me", "best child specialist in Islamabad", "cardiologist in Lahore", "gynecologist near me female", "ENT specialist Karachi", "orthopedic doctor near me", "psychiatrist online consultation", "doctor fee in Rawalpindi"],
    painsTitle: "What makes marketing for doctors *hard*",
    pains: [
      { title: "Hospital and directory listings outrank you", text: "Big hospitals and doctor directories take the top spots, even for your own name.", icon: "search" },
      { title: "Patients judge you by reviews", text: "A few negative or missing reviews can send patients to another doctor.", icon: "star" },
      { title: "No time for marketing", text: "Clinic hours leave little time to manage a website, profiles and social media.", icon: "clock" },
      { title: "Professional rules on claims", text: "Medical marketing must stay accurate and ethical, without guarantees or misleading claims.", icon: "shield" },
    ],
    solutionsTitle: "How we market *doctors*",
    solutions: [
      { title: "Your own doctor website", text: "A fast personal website with your qualifications, services, timings, fees and booking.", icon: "layout" },
      { title: "Google Business Profile", text: "Optimised profile for each clinic you practise at, with services, photos and Q&A.", icon: "map-pin" },
      { title: "Condition and treatment pages", text: "Helpful pages about the conditions you treat, which bring patients searching for help.", icon: "file" },
      { title: "Reviews from real patients", text: "A simple follow-up system that earns genuine reviews on Google.", icon: "star" },
      { title: "Directory consistency", text: "Accurate details on major doctor directories and hospital pages.", icon: "link" },
      { title: "Online consultation funnels", text: "WhatsApp and booking flows for patients who prefer online appointments.", icon: "phone" },
    ],
    services: ["local-seo", "website-content-writing", "wordpress-development", "on-page-seo", "facebook-marketing"],
    whyTitle: "Why doctors need their own *online presence*",
    content: `<p><strong>Patients search for doctors the same way they search for anything else — on Google.</strong> Relying only on hospital pages or directories means competing with every other doctor listed there.</p><ul><li>Rank for your name, specialty and city</li><li>Show your qualifications and experience clearly</li><li>Let patients book or message you directly</li><li>Build a reputation that follows you across clinics</li></ul>`,
    bodyTitle: "SEO for doctors: how to get found by more *patients*",
    body: `
<p>SEO for doctors focuses on three things: being visible when patients search for your specialty nearby, looking trustworthy when they find you, and making it easy to book.</p>
<h2>Start with your Google Business Profile</h2>
<p>For most doctors, the Google Maps listing brings more calls than the website. Choose the right primary category (for example “Dermatologist”), add every service, upload real photos of the clinic, keep timings accurate and answer common questions. If you practise at more than one clinic, each location should be represented accurately.</p>
<h2>Build a personal doctor website</h2>
<p>Your own website lets you rank for your name and specialty, show your qualifications and memberships, explain conditions you treat and take bookings. Each important condition or procedure deserves its own page answering what patients really ask: symptoms, treatment options, recovery and cost.</p>
<h2>Earn and manage reviews</h2>
<p>Reviews are a ranking factor and the first thing patients read. Ask satisfied patients for a review after their visit, reply to every review politely and never share patient details in replies.</p>
<h2>Keep claims accurate</h2>
<p>Avoid guarantees and before/after promises. Accurate, helpful content performs better with Google and protects your professional reputation. Pages should show who wrote or reviewed them and when they were updated.</p>
<p>Our healthcare experience includes SEO and Google Business Profile work for clinics and specialists in the USA — see the <a href="/case-studies">case studies</a>. For hospitals and multi-branch clinics, see our <a href="/industries/healthcare-seo">healthcare SEO</a> page, or our <a href="/seo-services/local-seo">local SEO service</a>.</p>`,
    caseStudyMatch: "clinic, neurology, mental health",
    faqs: [
      { q: "Do doctors really need SEO?", a: "Yes. Most patients search online for specialists and compare reviews before booking. SEO helps them find you instead of a directory or competitor." },
      { q: "Can you rank me for my own name?", a: "Yes. A personal website, consistent directory listings and a strong Google profile usually help you own the results for your name." },
      { q: "I work at several hospitals. Can you help?", a: "Yes. We make sure your details are accurate on each hospital page and directory, and link them to your personal website." },
      { q: "How do I get more Google reviews?", a: "We set up a simple, policy-compliant follow-up message asking satisfied patients for a review. We never buy or fake reviews." },
      { q: "Do you build websites for doctors?", a: "Yes. We build fast, mobile-friendly doctor websites with booking, WhatsApp and on-page SEO built in." },
    ],
    seo: { metaTitle: "SEO for Doctors and Medical Specialists in Pakistan", metaDescription: "SEO for doctors: Google Maps optimisation, personal doctor websites, condition pages and genuine patient reviews that bring more appointments.", focusKeyword: "seo for doctors", keywords: "SEO for doctors, doctor marketing, marketing for doctors in Pakistan, physician SEO, doctor website" },
  },

  {
    slug: "dental-seo",
    title: "Dental SEO and Marketing",
    shortTitle: "Dentists",
    icon: "sparkles",
    order: 3,
    showOnHome: false,
    excerpt: "Dental SEO, Google Maps and ads that fill your chair with new patients for implants, braces and more.",
    heroEyebrow: "Dental SEO",
    heroTitle: "Dental SEO that fills your *appointment book*",
    heroText: "Our dental SEO and marketing helps dental clinics rank in Google Maps, win high-value treatments like implants, braces and veneers, and turn searches into booked appointments — with tracking that shows exactly where every new patient came from.",
    searchQuery: "dentist near me",
    searches: ["dentist near me", "dental implants cost in Pakistan", "braces price in Lahore", "teeth whitening Islamabad", "root canal cost", "best dental clinic Karachi", "emergency dentist open now", "veneers price"],
    painsTitle: "The challenges dental clinics *face*",
    pains: [
      { title: "Every street has a dentist", text: "Dense competition means only the top Maps listings get the calls.", icon: "map-pin" },
      { title: "High-value treatments need trust", text: "Implants and braces are big decisions — patients research for weeks before choosing.", icon: "star" },
      { title: "Price shoppers", text: "Many searches start with “cost” or “price”, so clear, honest pricing information matters.", icon: "financial" },
      { title: "Empty chairs on slow days", text: "Without a steady flow of new patients, schedules have gaps.", icon: "clock" },
    ],
    solutionsTitle: "How we grow *dental clinics*",
    solutions: [
      { title: "Google Maps domination", text: "Optimised Google Business Profile, photos, services and reviews to reach the top three.", icon: "map-pin" },
      { title: "Treatment pages", text: "Dedicated pages for implants, braces, whitening and root canals, with FAQs and cost guidance.", icon: "file" },
      { title: "Before-and-after galleries", text: "Patient-approved results presented responsibly to build confidence.", icon: "camera" },
      { title: "Google Ads for high-value treatments", text: "Campaigns for implants and orthodontics with call and booking tracking.", icon: "target" },
      { title: "Social media for local trust", text: "Instagram and Facebook content showing your team, clinic and patient care.", icon: "chat" },
      { title: "Online booking and WhatsApp", text: "Make it effortless for patients to book the moment they decide.", icon: "phone" },
    ],
    services: ["local-seo", "google-ads-management", "website-content-writing", "instagram-marketing", "landing-page-design"],
    whyTitle: "Why dental clinics need *dental SEO*",
    content: `<p><strong>“Dentist near me” is one of the most common local searches.</strong> The clinics at the top of Google Maps receive most of those calls.</p><ul><li>Win patients searching for specific treatments</li><li>Build trust before the first visit</li><li>Reduce reliance on expensive ads</li><li>Track every call and booking</li></ul>`,
    bodyTitle: "Dental SEO: how to attract more *patients*",
    body: `
<p>Dental SEO combines local search, treatment content and conversion-focused design. Here is the approach we use for dental clinics.</p>
<h2>1. Win the Google Maps three-pack</h2>
<p>Use “Dentist” or “Dental clinic” as the primary category with relevant secondary categories (such as orthodontist or cosmetic dentist), list every treatment as a service, upload real photos and keep earning reviews. Consistent name, address and phone details across directories also matter.</p>
<h2>2. Create a page for each treatment</h2>
<p>Patients search for treatments, not just dentists. Implants, braces, aligners, whitening, veneers, root canals and paediatric dentistry each deserve a page explaining the procedure, who it suits, recovery, and a realistic cost range or the factors that affect price.</p>
<h2>3. Show proof responsibly</h2>
<p>Before-and-after photos (with patient consent), dentist credentials and reviews help patients feel confident. Keep claims accurate and avoid guarantees.</p>
<h2>4. Use ads for high-value treatments</h2>
<p>Google Ads for implants and orthodontics can pay back quickly when calls and bookings are tracked. Landing pages should match the ad and make booking easy.</p>
<h2>5. Make booking effortless</h2>
<p>Click-to-call, WhatsApp, online booking and clear opening hours turn visits into appointments. See our <a href="/seo-services/local-seo">local SEO</a> and <a href="/ppc-advertising-services-pakistan/google-ads-management">Google Ads management</a> services for details.</p>`,
    caseStudyMatch: "dental, clinic",
    faqs: [
      { q: "What is dental SEO?", a: "Dental SEO helps dental clinics rank on Google and Google Maps for searches like “dentist near me” and treatment searches such as implants or braces." },
      { q: "How quickly can my clinic rank in Google Maps?", a: "Profile and review improvements can lift Maps rankings within weeks; competitive cities may take 2–4 months." },
      { q: "Should I show prices on my website?", a: "Clear price ranges or the factors that affect cost help patients and capture “cost” searches. We help you present them honestly." },
      { q: "Do you run ads for dental implants?", a: "Yes. We run Google Ads for high-value treatments with call and booking tracking so you can see the return." },
      { q: "Can you manage our Instagram too?", a: "Yes. Social media builds trust and local awareness alongside SEO." },
    ],
    seo: { metaTitle: "Dental SEO and Marketing for Dentists and Clinics", metaDescription: "Dental SEO and marketing: rank in Google Maps, win implant and braces patients with treatment pages and ads, and track every booking.", focusKeyword: "dental seo", keywords: "dental SEO, dentist marketing, SEO for dentists, dental clinic marketing, dental marketing Pakistan" },
  },

  {
    slug: "law-firm-seo",
    title: "Law Firm SEO and Marketing",
    shortTitle: "Law firms",
    icon: "legal",
    order: 4,
    showOnHome: true,
    excerpt: "SEO and marketing for lawyers and law firms: practice-area pages, local search and trust that wins clients.",
    heroEyebrow: "Law firm SEO",
    heroTitle: "Law firm SEO that wins *clients*",
    heroText: "People look for a lawyer at a stressful moment and choose who appears credible first. Our law firm SEO and marketing helps lawyers and legal practices rank for their practice areas and city, build authority and turn searches into consultations.",
    searchQuery: "family lawyer near me",
    searches: ["lawyer near me", "best family lawyer in Lahore", "divorce lawyer Islamabad", "property lawyer Karachi", "corporate lawyer Pakistan", "immigration lawyer near me", "tax lawyer consultation", "law firm in Rawalpindi"],
    painsTitle: "Why legal marketing is *demanding*",
    pains: [
      { title: "High competition, high value", text: "One client can be worth a lot, so competition for legal searches is intense.", icon: "trending-up" },
      { title: "Trust and credibility first", text: "Clients need to see experience, qualifications and results before they call.", icon: "award" },
      { title: "Sensitive topics", text: "Content must be accurate and careful — legal information affects people’s lives.", icon: "shield" },
      { title: "Long, complex decisions", text: "Corporate and property clients compare several firms before choosing.", icon: "clock" },
    ],
    solutionsTitle: "How we market *law firms*",
    solutions: [
      { title: "Practice-area pages", text: "Dedicated pages for family, property, corporate, tax and immigration law, written clearly.", icon: "file" },
      { title: "Lawyer profiles", text: "Qualifications, bar memberships, experience and languages that build credibility.", icon: "users" },
      { title: "Local SEO for each office", text: "Google Business Profile, citations and reviews for every city you practise in.", icon: "map-pin" },
      { title: "Helpful legal guides", text: "Articles answering common legal questions that attract and educate clients.", icon: "pen" },
      { title: "Google Ads for urgent cases", text: "Campaigns for high-intent searches with call tracking.", icon: "target" },
      { title: "LinkedIn for corporate clients", text: "Thought leadership that reaches business decision-makers.", icon: "briefcase" },
    ],
    services: ["seo-services", "local-seo", "blog-writing", "google-ads-management", "linkedin-marketing"],
    whyTitle: "Why lawyers need *law firm SEO*",
    content: `<p><strong>Referrals still matter, but most clients now check you online first.</strong> A strong search presence builds credibility before the first call.</p><ul><li>Rank for your practice areas and city</li><li>Show experience and qualifications clearly</li><li>Attract clients researching legal questions</li><li>Generate consultations without relying only on referrals</li></ul>`,
    bodyTitle: "Law firm SEO: a guide for lawyers and legal *practices*",
    body: `
<p>Law firm SEO helps legal practices appear when potential clients search for a lawyer, a practice area or a legal question — and look credible enough to contact.</p>
<h2>Practice-area pages are the foundation</h2>
<p>Each practice area should have its own page that explains who you help, common situations, the process, typical timelines and what to bring to a first consultation. Location-specific pages (for example “family lawyer in Lahore”) work well when you genuinely serve that city.</p>
<h2>Show expertise and trust</h2>
<p>Legal content falls under Google’s highest quality expectations. Lawyer profiles with qualifications, bar enrolment, experience and published work, plus clear firm details and genuine reviews, all strengthen trust. Legal articles should be written or reviewed by a qualified lawyer and dated.</p>
<h2>Local SEO for law firms</h2>
<p>Optimise a Google Business Profile for each office, choose accurate categories, list practice areas as services and keep details consistent on legal directories.</p>
<h2>Content that answers real questions</h2>
<p>People search questions like “how to file for khula” or “property transfer process”. Clear, accurate guides attract these readers and position your firm as the expert — while making clear that articles are general information, not legal advice.</p>
<p>See our <a href="/seo-services">SEO services</a> and <a href="/seo-content-writing-service-pakistan/blog-writing">blog writing</a> for how we build this content.</p>`,
    caseStudyMatch: "law, legal",
    faqs: [
      { q: "What is law firm SEO?", a: "Law firm SEO helps lawyers rank on Google for their practice areas, city and legal questions, and builds the trust needed for clients to get in touch." },
      { q: "Can you write legal content?", a: "Our writers create clear legal content based on your input, and we recommend each article is reviewed by a lawyer from your firm before publishing." },
      { q: "Do you work with solo lawyers?", a: "Yes. We help solo practitioners and multi-office firms alike." },
      { q: "Are Google Ads worth it for lawyers?", a: "For urgent and high-value matters, often yes — when calls and enquiries are tracked and landing pages are strong." },
      { q: "How long does law firm SEO take?", a: "Local and niche practice areas can improve in 2–3 months; competitive city terms usually take 6 months or more." },
    ],
    seo: { metaTitle: "Law Firm SEO and Marketing for Lawyers in Pakistan", metaDescription: "Law firm SEO and marketing for lawyers: practice-area pages, local search, lawyer profiles and legal guides that turn searches into consultations.", focusKeyword: "law firm seo", keywords: "law firm SEO, SEO for lawyers, lawyer marketing, legal marketing Pakistan, attorney SEO" },
  },

  {
    slug: "real-estate-marketing",
    title: "Real Estate Marketing and SEO",
    shortTitle: "Real estate",
    icon: "real-estate",
    order: 5,
    showOnHome: true,
    excerpt: "SEO, property portals and lead-generation ads for real estate agencies, developers and portals.",
    heroEyebrow: "Real estate marketing",
    heroTitle: "Real estate marketing that brings *serious buyers*",
    heroText: "Our real estate marketing and SEO helps agencies, developers and property portals reach buyers and tenants searching by area, budget and property type — and turns them into qualified leads, not just clicks. We built and grew PropertyDealer.pk to 64,000+ organic clicks.",
    searchQuery: "plots for sale in DHA Lahore",
    searches: ["house for sale in Islamabad", "plots for sale DHA Lahore", "flats for rent in Karachi", "commercial property Rawalpindi", "Bahria Town plot prices", "real estate agent near me", "new housing projects Islamabad", "property dealer near me"],
    painsTitle: "Real estate marketing *challenges*",
    pains: [
      { title: "Portals dominate search", text: "Large property portals take most of the visibility for property searches.", icon: "search" },
      { title: "Low-quality leads", text: "Generic ads bring time-wasters instead of serious buyers.", icon: "users" },
      { title: "Constantly changing listings", text: "Properties sell and new ones arrive every week, which is hard to keep optimised.", icon: "repeat" },
      { title: "Trust in a cautious market", text: "Buyers want verified information and an agency they can rely on.", icon: "shield" },
    ],
    solutionsTitle: "How we grow *real estate* businesses",
    solutions: [
      { title: "Area and project pages", text: "Pages for every society, phase and project with prices, maps and amenities.", icon: "map-pin" },
      { title: "Listing SEO at scale", text: "Clean listing structure, schema and internal links so new properties get indexed fast.", icon: "layers" },
      { title: "Lead-generation ads", text: "Meta lead forms and Google Ads targeted by area, budget and intent.", icon: "target" },
      { title: "WhatsApp lead handling", text: "Click-to-WhatsApp campaigns and quick follow-up flows for agents.", icon: "phone" },
      { title: "Video and social content", text: "Property walkthroughs and reels that build interest and trust.", icon: "video" },
      { title: "Portal and website development", text: "Fast real estate websites and portals built to rank.", icon: "code" },
    ],
    services: ["seo-services", "facebook-instagram-ads", "web-design-and-development-services-pakistan", "local-seo", "social-media-marketing"],
    whyTitle: "Why real estate businesses need *digital marketing*",
    content: `<p><strong>Almost every property search in Pakistan starts online.</strong> Buyers compare areas, prices and agents long before they visit.</p><ul><li>Rank for the areas and projects you sell</li><li>Generate leads filtered by budget and intent</li><li>Build a brand buyers trust</li><li>Reduce dependence on third-party portals</li></ul>`,
    bodyTitle: "Real estate SEO and marketing: what *works*",
    body: `
<p>Real estate marketing works best when SEO captures people researching areas and projects, and ads capture people ready to enquire. Here is what we focus on.</p>
<h2>Area and project pages beat generic listings</h2>
<p>People search by location: “plots in DHA Phase 9”, “flats in Bahria Town”, “houses in F-11”. A dedicated page for each area or project — with price ranges, maps, amenities, nearby schools and available listings — ranks far better than a generic search page.</p>
<h2>Technical SEO for listing websites</h2>
<p>Listing sites create thousands of URLs from filters and expired properties. Canonicals, sitemaps, internal linking and smart handling of sold listings keep Google focused on the pages that matter.</p>
<h2>Lead generation that filters quality</h2>
<p>Meta lead forms and Google Ads can bring many leads; the key is qualifying them with budget, area and timeline questions and fast follow-up on WhatsApp.</p>
<h2>Our real estate experience</h2>
<p>We designed and built <strong>PropertyDealer.pk</strong>, then grew it with SEO, AI search optimisation, content and social media from a brand-new domain to 64,000+ organic clicks and 5.8 million search impressions in ten months. Read the full <a href="/case-studies/propertydealer-pk">case study</a>.</p>`,
    caseStudyMatch: "real estate, property",
    faqs: [
      { q: "Can SEO compete with big property portals?", a: "Yes, especially for specific areas, projects and long-tail searches where portals are generic. PropertyDealer.pk grew to 64K+ organic clicks this way." },
      { q: "Do you run Facebook lead ads for real estate?", a: "Yes. We run Meta lead form and WhatsApp campaigns with qualifying questions to improve lead quality." },
      { q: "Can you build a property portal?", a: "Yes. We build real estate websites and portals with listing management, search filters and SEO built in." },
      { q: "How do you improve lead quality?", a: "Better targeting, qualifying questions, area-specific landing pages and fast follow-up all reduce time-wasters." },
      { q: "Do you work with developers launching projects?", a: "Yes. We plan launch campaigns with landing pages, ads and content for new housing projects." },
    ],
    seo: { metaTitle: "Real Estate Marketing and SEO Services in Pakistan", metaDescription: "Real estate marketing and SEO for agencies, developers and portals: area pages, listing SEO and lead ads that bring serious buyers. 64K+ clicks for PropertyDealer.pk.", focusKeyword: "real estate marketing", keywords: "real estate marketing Pakistan, real estate SEO, property marketing, real estate digital marketing, real estate leads" },
  },

  {
    slug: "ecommerce-marketing",
    title: "E-commerce Marketing",
    shortTitle: "E-commerce",
    icon: "ecommerce",
    order: 6,
    showOnHome: true,
    excerpt: "SEO, Shopping ads, Meta ads and conversion work that grow online store sales profitably.",
    heroEyebrow: "E-commerce marketing",
    heroTitle: "E-commerce marketing that grows *profitable* sales",
    heroText: "Our e-commerce marketing helps Shopify, WooCommerce and marketplace sellers grow revenue — not just traffic. We combine e-commerce SEO, Google Shopping, Meta ads, email and conversion improvements, measured by orders and return on ad spend.",
    searchQuery: "buy wireless earbuds online Pakistan",
    searches: ["buy online in Pakistan", "price in Pakistan", "best online store Pakistan", "cash on delivery shopping", "Shopify store Pakistan", "online grocery Islamabad", "mobile price in Pakistan", "free delivery online shopping"],
    painsTitle: "What holds online stores *back*",
    pains: [
      { title: "Rising ad costs", text: "Relying only on Meta ads makes every order more expensive over time.", icon: "trending-up" },
      { title: "Copied product content", text: "Supplier descriptions mean Google sees your pages as duplicates.", icon: "file" },
      { title: "Cash-on-delivery returns", text: "Fake and cancelled COD orders eat into margins.", icon: "repeat" },
      { title: "Visitors who don’t buy", text: "Most shoppers leave without ordering and never come back.", icon: "click" },
    ],
    solutionsTitle: "How we grow *online stores*",
    solutions: [
      { title: "E-commerce SEO", text: "Category and product pages that rank for buying searches and “price in Pakistan”.", icon: "search" },
      { title: "Google Shopping and PMax", text: "Product listing ads with optimised feeds.", icon: "store" },
      { title: "Meta ads for sales", text: "Catalogue, video and Advantage+ campaigns optimised for purchases.", icon: "target" },
      { title: "Remarketing", text: "Bring back visitors and cart abandoners with dynamic ads.", icon: "repeat" },
      { title: "Conversion improvements", text: "Faster pages, clearer product pages and smoother checkout.", icon: "gauge" },
      { title: "Tracking that matches orders", text: "GA4 e-commerce, Pixel and Conversions API set up properly.", icon: "line-chart" },
    ],
    services: ["ecommerce-seo", "google-shopping-ads", "facebook-instagram-ads", "remarketing", "ecommerce-website-development", "product-description-writing"],
    whyTitle: "Why online stores need a *full-funnel* plan",
    content: `<p><strong>Ads bring sales today; SEO and retention make them profitable.</strong> Stores that depend on one channel struggle when costs rise.</p><ul><li>Free traffic from product and category rankings</li><li>Ads optimised for orders, not clicks</li><li>Remarketing that recovers lost sales</li><li>Data you can trust for decisions</li></ul>`,
    bodyTitle: "E-commerce marketing: a growth playbook for online *stores*",
    body: `
<p>Growing an online store profitably means balancing acquisition, conversion and retention. Here is the playbook we use.</p>
<h2>Acquisition: SEO and paid together</h2>
<p>E-commerce SEO targets category and product searches so you earn orders without paying per click. Google Shopping and Performance Max capture people actively shopping, while Meta ads create demand with video and catalogue ads.</p>
<h2>Conversion: make buying effortless</h2>
<p>Fast pages, clear product photos, honest delivery times, reviews and a short checkout can lift conversion rates significantly. In Pakistan, WhatsApp support and trusted payment options (cards, wallets and COD) reduce hesitation.</p>
<h2>Retention: the cheapest sale is a repeat one</h2>
<p>Email and WhatsApp flows for abandoned carts, post-purchase follow-ups and win-back offers bring customers back at a fraction of the cost of new ones.</p>
<h2>Our e-commerce results</h2>
<p>We grew an online grocery store and an electronics store in Pakistan, and stores in the USA and UK selling jewellery, hair extensions and lithium batteries — and built online stores for Khan Baba and Misali Foods. See the <a href="/case-studies">case studies</a>.</p>`,
    caseStudyMatch: "e-commerce, ecommerce, store, shop, grocery",
    faqs: [
      { q: "Which platforms do you work with?", a: "Shopify, WooCommerce, custom stores and marketplaces such as Daraz and Amazon." },
      { q: "Should I focus on SEO or ads first?", a: "Most stores need ads for immediate sales and SEO for long-term profitability. We plan the mix based on your margins and budget." },
      { q: "Can you reduce fake COD orders?", a: "We can add order confirmation flows, better targeting and checkout changes that reduce fake and cancelled orders." },
      { q: "Do you set up Google Shopping?", a: "Yes. We set up Merchant Center, optimise feeds and run Shopping or Performance Max campaigns." },
      { q: "How do you measure success?", a: "By orders, revenue, return on ad spend and customer acquisition cost — not just traffic." },
    ],
    seo: { metaTitle: "E-commerce Marketing Agency for Online Stores in Pakistan", metaDescription: "E-commerce marketing for Shopify and WooCommerce stores: SEO, Google Shopping, Meta ads, remarketing and conversion work that grow profitable sales.", focusKeyword: "ecommerce marketing agency", keywords: "ecommerce marketing agency, online store marketing, Shopify marketing, ecommerce marketing Pakistan, ecommerce growth" },
  },
];
