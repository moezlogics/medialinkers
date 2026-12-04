import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { getIndustries } from "@/lib/data";
import { Icon } from "@/lib/icons";
import type { SectionProps } from "./types";

type Ind = { title: string; icon?: string; slug?: string; excerpt?: string };

/**
 * Industries we serve. By default it lists the published industry pages (each linking to its
 * own page); "manual" shows the hand-typed list instead. Layout "cards" shows descriptions.
 */
export default async function Industries({ data, ctx }: SectionProps) {
  const cards = data.layout === "cards";
  let items: Ind[] = [];
  if (data.source !== "manual") {
    const all = await getIndustries();
    items = (cards ? all : all.filter((i) => i.showOnHome !== false)).map((i) => ({ title: i.shortTitle || i.title, icon: i.icon, slug: i.slug, excerpt: i.excerpt }));
  }
  if (!items.length) items = (data.items || []).filter((i: Ind) => i.title);
  if (!items.length) return null;
  const onIndex = ctx.path === "/industries";

  return (
    <section className="relative isolate section bg-white">
      {ctx.decor}
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} text={data.text} align="center" as={ctx.headingAs} />
        {cards ? (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={(i % 3) * 0.05}>
                <Link href={it.slug ? `/industries/${it.slug}` : "/contact-us"} className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-paper/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:bg-white hover:shadow-[0_30px_60px_-35px_rgba(11,11,15,.4)]">
                  <span className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                      <Icon name={it.icon || "briefcase"} className="size-5" />
                    </span>
                    <ArrowUpRight className="size-5 text-ink/40 transition-all group-hover:rotate-45 group-hover:text-ink" />
                  </span>
                  <span className="mt-5 font-display text-xl font-bold leading-tight">{it.title}</span>
                  {it.excerpt && <span className="mt-2 text-sm leading-relaxed text-muted">{it.excerpt}</span>}
                </Link>
              </Reveal>
            ))}
          </ul>
        ) : (
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-5">
            {items.map((it, i) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-accent group-hover:text-white">
                    <Icon name={it.icon || "briefcase"} className="size-5" />
                  </span>
                  <span className="text-sm font-semibold md:text-[15px]">{it.title}</span>
                </>
              );
              const cls = "group flex items-center gap-3 rounded-full border border-line bg-paper p-1.5 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white";
              return (
                <Reveal as="li" key={it.title} delay={(i % 5) * 0.05}>
                  {it.slug ? <Link href={`/industries/${it.slug}`} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}
                </Reveal>
              );
            })}
          </ul>
        )}
        {!onIndex && items.some((i) => i.slug) && (
          <div className="mt-8 text-center">
            <Link href="/industries" className="btn btn-outline">All industries <ArrowUpRight className="size-4" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
