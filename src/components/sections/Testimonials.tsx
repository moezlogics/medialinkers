import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Quote, Star } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";
import { getTestimonials } from "@/lib/data";
import { Icon } from "@/lib/icons";
import type { TestimonialDoc } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./types";

const SOURCE_ICON: Record<string, string> = { google: "google", facebook: "facebook", linkedin: "linkedin", whatsapp: "whatsapp" };
// Calm avatar colours, picked from the name so each person keeps theirs
const AVATAR = ["bg-[#ffbf99] text-ink", "bg-[#b7a3ff] text-ink", "bg-[#c9ef3c] text-ink", "bg-[#97c4ff] text-ink", "bg-ink text-white", "bg-[#ffd45e] text-ink"];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "");
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function Card({ t }: { t: TestimonialDoc }) {
  const rating = Math.min(5, Math.max(1, Math.round(t.rating || 5)));
  const source = t.source?.trim();
  const icon = source ? SOURCE_ICON[source.toLowerCase()] : undefined;
  const meta = [t.role, t.company, t.location].filter(Boolean).join(" · ");
  return (
    <figure className="relative flex h-full break-inside-avoid flex-col rounded-[1.75rem] border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(11,11,15,.35)] md:p-7">
      <Quote className="absolute right-6 top-6 size-9 text-accent/15" aria-hidden="true" />
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={cn("size-4", i < rating ? "fill-accent text-accent" : "text-ink/15")} aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/85 md:text-base">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {t.avatar ? (
          <Image src={t.avatar} alt="" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover" />
        ) : (
          <span className={cn("grid size-11 shrink-0 place-items-center rounded-full font-display text-sm font-bold uppercase", AVATAR[hash(t.name) % AVATAR.length])} aria-hidden="true">
            {initials(t.name)}
          </span>
        )}
        <span className="min-w-0">
          <cite className="block font-semibold not-italic">{t.name}</cite>
          {meta && <span className="block truncate text-sm text-muted">{meta}</span>}
        </span>
      </figcaption>
      {(source || t.reviewDate || t.service) && (
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-4 text-xs text-muted">
          {source &&
            (t.sourceUrl ? (
              <a href={t.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-ink/80 hover:text-accent">
                {icon ? <Icon name={icon} className="size-3.5" /> : <BadgeCheck className="size-3.5" aria-hidden="true" />}
                {source} review <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink/80">
                {icon ? <Icon name={icon} className="size-3.5" /> : <BadgeCheck className="size-3.5" aria-hidden="true" />}
                {source} review
              </span>
            ))}
          {t.reviewDate && <span>{t.reviewDate}</span>}
          {t.service && <span className="rounded-full bg-paper px-2.5 py-1 font-medium text-ink/70">{t.service}</span>}
        </div>
      )}
    </figure>
  );
}

/**
 * Client reviews. Every review is shown exactly once (no looping marquee that repeats the
 * same few quotes); short lists sit in a row, longer ones in a masonry wall.
 */
export default async function Testimonials({ data, ctx }: SectionProps) {
  const all = await getTestimonials();
  // Guard against the same review being added twice in the admin
  const seen = new Set<string>();
  const list = all.filter((t) => {
    const key = t.quote.toLowerCase().replace(/\W+/g, " ").trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, Math.max(1, Number(data.limit) || 12));
  if (!list.length) return null;
  const avg = list.reduce((n, t) => n + Math.min(5, Math.max(1, t.rating || 5)), 0) / list.length;

  return (
    <section className="relative isolate section overflow-hidden">
      {ctx.decor}
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} text={data.text} align="center" as={ctx.headingAs} />
        {list.length >= 5 && (
          <p className="-mt-4 mb-8 flex items-center justify-center gap-2 text-sm text-muted md:-mt-6">
            <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
            <span><strong className="text-ink">{avg.toFixed(1)}</strong> average from {list.length} client reviews</span>
          </p>
        )}
        {list.length <= 3 ? (
          <div className={cn("mx-auto grid gap-4", list.length === 1 ? "max-w-xl" : list.length === 2 ? "max-w-4xl md:grid-cols-2" : "md:grid-cols-3")}>
            {list.map((t) => <Card key={t._id} t={t} />)}
          </div>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {list.map((t) => <Card key={t._id} t={t} />)}
          </div>
        )}
      </div>
    </section>
  );
}
