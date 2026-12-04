import Link from "next/link";
import Highlight from "@/components/site/Highlight";
import { withToc } from "@/lib/toc";
import { cn } from "@/lib/utils";

export type Person = { name: string; role?: string; url?: string };

/**
 * Long-form guide (the main reading content of a service or industry page): heading,
 * written-by / reviewed-by / updated line, a sticky "On this page" list and the article.
 */
export default function Guide({ html, title, eyebrow = "The complete guide", author, reviewer, updated, className }: { html: string; title: string; eyebrow?: string; author: Person; reviewer?: Person | null; updated?: string; className?: string }) {
  const guide = withToc(html);
  const date = updated ? new Date(updated).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : "";
  const toc = guide.toc.filter((t) => t.level === 2);
  return (
    <section className={cn("relative isolate section bg-white", className)} id="guide">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-3 text-muted">{eyebrow}</p>
          <h2 className="text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl"><Highlight text={title} /></h2>
        </div>
        <div className={cn("mx-auto mt-10 grid gap-10", toc.length > 2 ? "max-w-6xl lg:grid-cols-[240px_minmax(0,1fr)]" : "max-w-3xl")}>
          {toc.length > 2 && (
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28 rounded-2xl border border-line bg-paper/60 p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">On this page</p>
                <ol className="space-y-2 text-sm">
                  {toc.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`} className="text-ink/70 transition-colors hover:text-accent">{t.text}</a></li>
                  ))}
                </ol>
              </div>
            </nav>
          )}
          <div className="min-w-0">
            <Byline author={author} reviewer={reviewer || null} updated={date} />
            <div className="rich prose prose-lg mt-8 max-w-none [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28" dangerouslySetInnerHTML={{ __html: guide.html }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Written by / reviewed by / updated" line above a guide. */
export function Byline({ author, reviewer, updated }: { author: Person; reviewer: Person | null; updated: string }) {
  const who = (p: Person, rel?: string) =>
    p.url ? (
      <a href={p.url} rel={rel} className="font-semibold text-ink underline-offset-4 hover:underline" {...(/^https?:/.test(p.url) ? { target: "_blank" } : {})}>{p.name}</a>
    ) : (
      <span className="font-semibold text-ink">{p.name}</span>
    );
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-line bg-paper/60 px-5 py-4 text-sm text-muted">
      <span className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-display text-xs font-bold text-white" aria-hidden="true">ML</span>
        <span>
          Written by {who(author, "author")}
          {author.role && <span className="block text-xs">{author.role}</span>}
        </span>
      </span>
      {reviewer && (
        <span>
          Reviewed by {who(reviewer)}
          {reviewer.role && <span className="block text-xs">{reviewer.role}</span>}
        </span>
      )}
      {updated && (
        <span>
          Last updated <span className="font-semibold text-ink">{updated}</span>
        </span>
      )}
      <Link href="/case-studies" className="ml-auto font-semibold text-accent hover:underline">See our results →</Link>
    </div>
  );
}
