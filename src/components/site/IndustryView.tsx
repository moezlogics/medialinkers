import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Check, MapPin, Mic, Search, Star } from "lucide-react";
import Breadcrumbs from "./Breadcrumbs";
import Highlight from "./Highlight";
import JsonLd from "./JsonLd";
import SectionHeading from "./SectionHeading";
import FaqList from "./FaqList";
import ContactForm from "./ContactForm";
import Guide from "./Guide";
import { Reveal } from "./Reveal";
import PixelShapes from "@/components/shapes/PixelShapes";
import Scene3D from "@/components/three/Scene3D";
import { FeatureGrid } from "@/components/sections/Features";
import Process from "@/components/sections/Process";
import AuditCta from "@/components/sections/AuditCta";
import Stats from "@/components/sections/Stats";
import { CaseStudyShowcase } from "@/components/sections/Work";
import { getIndustries, getProjectsForIndustry } from "@/lib/data";
import { Icon } from "@/lib/icons";
import { breadcrumbLd, canonicalUrl, customLd, faqLd, industryLd, webPageLd } from "@/lib/seo";
import type { IndustryDoc, ServiceDoc, SiteSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

const DEFAULT_PROCESS = [
  { title: "Understand your patients, clients or buyers", text: "We learn how your customers search, compare and decide in your industry.", icon: "search" },
  { title: "Audit your visibility", text: "Website, Google Business Profile, ads and competitors — where you stand today.", icon: "gauge" },
  { title: "Plan for leads, not likes", text: "A focused plan tied to calls, bookings, enquiries or sales, with monthly targets.", icon: "target" },
  { title: "Execute and improve", text: "Specialists run SEO, content, ads and social — and we report what each brings back.", icon: "rocket" },
];

/** Hero illustration: a search for the industry with "your business" ranking first. */
function SearchMock({ query, name, icon }: { query: string; name: string; icon?: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[460px]" aria-hidden="true">
      <div className="anim-rise rounded-[1.75rem] border border-line bg-white p-4 shadow-[0_40px_90px_-40px_rgba(11,11,15,.45)] sm:p-5">
        <div className="flex items-center gap-3 rounded-full border border-line bg-paper/70 px-4 py-3">
          <Search className="size-4 shrink-0 text-ink/50" />
          <span className="min-w-0 flex-1 truncate text-sm font-medium">{query}</span>
          <Mic className="size-4 shrink-0 text-accent" />
        </div>
        <p className="mt-3 px-1 text-[11px] text-ink/40">Top results near you</p>
        <div className="mt-2 space-y-2.5">
          <div className="relative rounded-2xl border-2 border-accent bg-accent/[0.04] p-3.5">
            <span className="absolute -right-2 -top-2.5 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-white shadow-lg">#1</span>
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-white"><Icon name={icon} className="size-5" /></span>
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-display font-bold"><span className="truncate">Your business</span><span className="shrink-0 rounded-full bg-paper px-2 py-0.5 text-[10px] font-semibold text-ink/60">{name}</span></p>
                <p className="flex items-center gap-1 text-xs text-ink/60">
                  <span className="font-semibold text-ink">4.9</span>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3 fill-accent text-accent" />)}
                  <span>· Open now</span>
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-2 text-[11px] font-semibold">
              <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">Website</span>
              <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">Directions</span>
              <span className="rounded-full bg-accent px-2.5 py-1 text-white shadow-sm">Call</span>
            </div>
          </div>
          {[0.72, 0.58].map((w, i) => (
            <div key={i} className="flex items-center gap-3 rounded-2xl border border-line p-3.5 opacity-60">
              <span className="size-10 shrink-0 rounded-xl bg-paper" />
              <div className="flex-1 space-y-2">
                <span className="block h-2.5 rounded-full bg-ink/10" style={{ width: `${w * 100}%` }} />
                <span className="block h-2 w-1/3 rounded-full bg-ink/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="animate-float absolute -bottom-5 -left-3 flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 shadow-xl sm:-left-8">
        <MapPin className="size-4 text-accent" />
        <span className="text-sm font-semibold">Map pack + organic</span>
      </div>
    </div>
  );
}

export default async function IndustryView({ industry: i, services, settings }: { industry: IndustryDoc; services: ServiceDoc[]; settings: SiteSettings }) {
  const path = `/industries/${i.slug}`;
  const short = i.shortTitle || i.title;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: short, path },
  ];

  // Linked services (main or sub-services) with their real URLs
  const svcIndex = new Map<string, { title: string; slug: string; icon?: string; excerpt?: string; path: string }>();
  for (const m of services) {
    svcIndex.set(m._id, { title: m.title, slug: m.slug, icon: m.icon, excerpt: m.excerpt, path: `/${m.slug}` });
    for (const c of m.children || []) svcIndex.set(c._id, { title: c.title, slug: `${m.slug}/${c.slug}`, icon: c.icon, excerpt: c.excerpt, path: `/${m.slug}/${c.slug}` });
  }
  const linked = (i.serviceRefs || []).map((id) => svcIndex.get(String(id))).filter(Boolean) as { title: string; slug: string; icon?: string; excerpt?: string; path: string }[];

  const [projects, all] = await Promise.all([getProjectsForIndustry(i.caseStudyMatch || "", 3), getIndustries()]);
  const others = all.filter((x) => x.slug !== i.slug);
  const process = i.process?.length ? i.process : DEFAULT_PROCESS;
  const ctx = { settings, services, path, headingAs: "h2" as const };

  return (
    <>
      <JsonLd
        data={[
          webPageLd({
            name: i.seo?.metaTitle || i.heroTitle || i.title,
            description: i.seo?.metaDescription || i.excerpt,
            path,
            image: i.image,
            datePublished: i.createdAt,
            dateModified: i.updatedAt,
            breadcrumb: true,
            mainEntity: `${canonicalUrl(path)}#service`,
            author: i.authorName ? { name: i.authorName, role: i.authorRole, url: i.authorUrl } : null,
            reviewer: i.reviewerName ? { name: i.reviewerName, role: i.reviewerRole, url: i.reviewerUrl } : null,
          }),
          industryLd(i, settings, linked),
          breadcrumbLd(crumbs, path),
          faqLd(i.faqs || [], path),
          customLd(i.seo?.schemaJson),
        ]}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Scene3D variant="corner" theme="default" />
        <div className="container-x relative grid items-center gap-12 py-10 md:py-14 lg:grid-cols-[1.2fr_1fr]">
          <div className="anim-rise">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow mb-3 mt-5 flex items-center gap-2 text-muted">
              <span className="grid size-6 place-items-center rounded-full bg-ink text-white"><Icon name={i.icon} className="size-3.5" /></span>
              {i.heroEyebrow || `${short} marketing`}
            </p>
            <h1 className="h-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem]">
              <Highlight text={i.heroTitle || i.title} />
            </h1>
            {i.heroText && <p className="mt-5 max-w-2xl leading-relaxed text-muted md:text-lg">{i.heroText}</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#consultation" className="btn btn-accent !px-6 !py-4">{i.ctaLabel || "Get a free marketing plan"} <ArrowUpRight className="size-4" /></a>
              <a href="#free-audit" className="btn btn-outline !px-6 !py-4">Free SEO audit</a>
            </div>
            {linked.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Services we use">
                {linked.slice(0, 5).map((s) => (
                  <li key={s.path}>
                    <Link href={s.path} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold transition-colors hover:border-ink">
                      <Icon name={s.icon} className="size-3.5 text-accent" /> {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <SearchMock query={i.searchQuery || `best ${short.toLowerCase()} near me`} name={short} icon={i.icon} />
        </div>
      </section>

      {/* Challenges */}
      {i.pains?.length > 0 && (
        <section className="relative isolate section bg-ink text-white">
          <PixelShapes theme="default" seed={2} dark />
          <div className="container-x">
            <SectionHeading eyebrow="The challenge" title={i.painsTitle || `Why ${short.toLowerCase()} marketing is *different*`} dark />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {i.pains.map((p, n) => (
                <Reveal key={n} delay={n * 0.05} className="flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
                  <span className="font-display text-sm font-bold text-lime">{String(n + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-display text-xl font-bold leading-tight">{p.title}</h3>
                  {p.text && <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What we do */}
      {i.solutions?.length > 0 && (
        <section className="relative isolate section">
          <PixelShapes theme="default" seed={3} />
          <div className="container-x">
            <SectionHeading eyebrow="How we help" title={i.solutionsTitle || `How we grow ${short.toLowerCase()} *businesses*`} />
            <FeatureGrid items={i.solutions} columns={i.solutions.length % 3 === 0 ? "3" : i.solutions.length === 4 ? "4" : "3"} />
          </div>
        </section>
      )}

      {/* Searches we help them win */}
      {i.searches?.length > 0 && (
        <section className="relative isolate section !pt-0">
          <div className="container-x">
            <div className="rounded-[2rem] border border-line bg-white p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-center">
                <div>
                  <p className="eyebrow mb-3 text-muted">Searches we target</p>
                  <h2 className="text-3xl font-bold leading-[1.05] sm:text-4xl">Be the answer when they <Highlight text="*search*" /></h2>
                  <p className="mt-4 text-muted">Real searches people make before choosing a {short.toLowerCase()} business. We build pages, profiles and ads to win them.</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {i.searches.map((q) => (
                    <li key={q} className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-4 py-2 text-sm">
                      <Search className="size-3.5 text-accent" aria-hidden="true" /> {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why it matters */}
      {(i.whyTitle || i.content) && (
        <section className="relative isolate section bg-white">
          <PixelShapes theme="default" seed={1} />
          <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <Reveal>
              <p className="eyebrow mb-3 text-muted">Why it matters</p>
              <h2 className="text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl"><Highlight text={i.whyTitle || `Why ${short.toLowerCase()} businesses need digital *marketing*`} /></h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rich prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: i.content || "" }} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Recommended services */}
      {linked.length > 0 && (
        <section className="relative isolate section">
          <PixelShapes theme="default" seed={4} />
          <div className="container-x">
            <SectionHeading eyebrow="Services" title={`Services for ${short.toLowerCase()} *businesses*`} action={<Link href="/services" className="btn btn-dark shrink-0">All services <ArrowUpRight className="size-4" /></Link>} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {linked.map((s) => (
                <Link key={s.path} href={s.path} className="group flex items-center gap-4 rounded-[1.5rem] border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-ink">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper transition-colors group-hover:bg-accent group-hover:text-white"><Icon name={s.icon} className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold leading-tight">{s.title}</span>
                    {s.excerpt && <span className="line-clamp-2 text-sm text-muted">{s.excerpt}</span>}
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:rotate-45" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="relative isolate section">
          <div className="container-x">
            <SectionHeading eyebrow="Case studies" title={`${short} *results*`} text="Numbers from real client accounts — not projections." action={<Link href="/case-studies" className="btn btn-dark shrink-0">All case studies <ArrowUpRight className="size-4" /></Link>} />
            <CaseStudyShowcase projects={projects} services={services} />
          </div>
        </section>
      )}

      {i.stats?.length > 0 && <Stats data={{ eyebrow: "Proof", title: i.statsTitle || "Results that *matter*", items: i.stats, variant: "dark" }} ctx={ctx} />}

      <Process data={{ eyebrow: "How we work", title: `Our ${short.toLowerCase()} marketing *process*`, steps: process }} />

      {i.body && (
        <Guide
          html={i.body}
          eyebrow="Industry guide"
          title={i.bodyTitle || `${short} marketing: the complete *guide*`}
          author={{ name: i.authorName || "Media Linkers marketing team", role: i.authorRole || "Specialists since 2008", url: i.authorUrl || "/about-us" }}
          reviewer={i.reviewerName ? { name: i.reviewerName, role: i.reviewerRole, url: i.reviewerUrl } : null}
          updated={i.updatedAt}
        />
      )}

      {i.faqs?.length > 0 && (
        <section className="relative isolate section">
          <PixelShapes theme="default" seed={5} />
          <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
            <Reveal>
              <p className="eyebrow mb-3 text-muted">FAQs</p>
              <h2 className="text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl">{short} marketing — <Highlight text="*FAQs*" /></h2>
            </Reveal>
            <FaqList items={i.faqs} />
          </div>
        </section>
      )}

      <AuditCta
        data={{
          eyebrow: "Free audit",
          title: i.ctaTitle || "Get your free *audit* today",
          text: i.ctaText || `Share your website and email. A specialist who works with ${short.toLowerCase()} businesses reviews it by hand and sends a prioritised report within 24 hours.`,
          placeholder: "yourwebsite.com",
          buttonLabel: "Get my free audit",
          points: ["Manual expert review", "Delivered within 24 hours", "No obligation"],
        }}
      />

      {/* Consultation form */}
      <section className="relative isolate section scroll-mt-24 bg-ink text-white" id="consultation">
        <PixelShapes theme="default" seed={6} dark />
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <p className="eyebrow mb-3 text-white/60">Free consultation</p>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl">Let’s grow your <Highlight text={`*${short.toLowerCase()}*`} tone="lime" /> business</h2>
            <p className="mt-5 max-w-md text-white/70 md:text-lg">Tell us about your goals. We’ll reply within one business day with a clear plan — no obligation.</p>
            <ul className="mt-6 space-y-2">
              {["A specialist who knows your industry", "Custom plan & transparent pricing", "No long lock-in contracts"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-lime text-ink"><Check className="size-3" /></span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="text-ink">
            <Suspense fallback={<div className="h-[520px] animate-pulse rounded-[1.75rem] bg-white/10" />}>
              <ContactForm services={services.map((x) => x.title)} type="quote" />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Other industries */}
      {others.length > 0 && (
        <section className="relative isolate section">
          <div className="container-x">
            <SectionHeading eyebrow="Industries" title="Other industries we *serve*" action={<Link href="/industries" className="btn btn-dark shrink-0">All industries <ArrowUpRight className="size-4" /></Link>} />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {others.slice(0, 8).map((o) => (
                <li key={o.slug}>
                  <Link href={`/industries/${o.slug}`} className={cn("group flex h-full items-center gap-3 rounded-[1.25rem] border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-ink")}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper transition-colors group-hover:bg-accent group-hover:text-white"><Icon name={o.icon} className="size-4" /></span>
                    <span className="font-semibold leading-tight">{o.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
