import Hero from "./Hero";
import PageHero from "./PageHero";
import Logos from "./Logos";
import Marquee from "./Marquee";
import Statement from "./Statement";
import Services from "./Services";
import Stats from "./Stats";
import Process from "./Process";
import Features from "./Features";
import ImageText from "./ImageText";
import RichText from "./RichText";
import AuditCta from "./AuditCta";
import Industries from "./Industries";
import Testimonials from "./Testimonials";
import Work from "./Work";
import Pricing from "./Pricing";
import FaqSection from "./FaqSection";
import Blog from "./Blog";
import BlogList from "./BlogList";
import Contact from "./Contact";
import Team from "./Team";
import Cta from "./Cta";
import Embed from "./Embed";
import type { Section } from "@/lib/types";
import type { SectionCtx } from "./types";
import PixelShapes from "@/components/shapes/PixelShapes";
import { themeForPage } from "@/components/shapes/themes";

/* eslint-disable @typescript-eslint/no-explicit-any */
const MAP: Record<string, (p: { data: any; ctx: SectionCtx }) => any> = {
  hero: Hero,
  pageHero: PageHero,
  logos: Logos,
  marquee: Marquee,
  statement: ({ data, ctx }) => <Statement data={data} decor={ctx.decor} />,
  services: Services,
  stats: Stats,
  process: ({ data, ctx }) => <Process data={data} headingAs={ctx.headingAs} decor={ctx.decor} />,
  features: Features,
  imageText: ImageText,
  richText: RichText,
  auditCta: ({ data }) => <AuditCta data={data} />,
  industries: Industries,
  testimonials: Testimonials,
  work: Work,
  pricing: Pricing,
  faq: FaqSection,
  blog: Blog,
  blogList: BlogList,
  contact: Contact,
  team: Team,
  cta: Cta,
  embed: Embed,
};

/** Sections that get decorative shapes (heroes, CTAs and contact draw their own). */
const DECORATED = new Set(["statement", "services", "stats", "process", "features", "imageText", "industries", "testimonials", "work", "pricing", "faq", "blog", "team"]);

export default function SectionRenderer({ sections, ctx }: { sections: Section[]; ctx: Omit<SectionCtx, "headingAs"> }) {
  const visible = sections.filter((s) => s.enabled !== false && MAP[s.type]);
  const theme = themeForPage(ctx.page?.slug);
  let n = 0;
  return (
    <>
      {visible.map((s, i) => {
        const C = MAP[s.type];
        const data = s.data || {};
        // A few soft shapes in the margins of ordinary sections; each section gets a different arrangement
        const decor = DECORATED.has(s.type) && data.shapes !== "none" ? <PixelShapes theme={theme} seed={n++} dark={s.type === "stats" ? data.variant !== "light" : data.variant === "dark"} /> : null;
        return <C key={s.uid || i} data={data} ctx={{ ...ctx, headingAs: i === 0 ? "h1" : "h2", decor }} />;
      })}
    </>
  );
}
