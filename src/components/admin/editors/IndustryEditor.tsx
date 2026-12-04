"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api, Card, Field, Input, Select, Switch, Tabs, Textarea } from "../ui";
import EditorBar from "../EditorBar";
import SeoPanel from "../SeoPanel";
import { IconPicker, ListField, RichEditor, TagsInput } from "../fields";
import { ImageField } from "../MediaLibrary";
import { useSaveShortcut } from "../useSaveShortcut";
import type { Field as FieldDef } from "@/lib/sections";
import type { IndustryDoc } from "@/lib/types";
import { cn, slugify } from "@/lib/utils";

const ITEM_FIELDS: FieldDef[] = [
  { name: "icon", label: "Icon", type: "icon" },
  { name: "title", label: "Title", type: "text" },
  { name: "text", label: "Text", type: "textarea" },
];
const STAT_FIELDS: FieldDef[] = [
  { name: "value", label: "Value (e.g. +120%)", type: "text" },
  { name: "label", label: "Label", type: "text" },
];
const FAQ_FIELDS: FieldDef[] = [
  { name: "q", label: "Question", type: "text", full: true },
  { name: "a", label: "Answer", type: "textarea" },
];

type Svc = { _id: string; title: string; parent?: string | null };

const blank = (): IndustryDoc => ({
  _id: "", title: "", shortTitle: "", slug: "", icon: "briefcase", image: "", excerpt: "", heroEyebrow: "", heroTitle: "", heroText: "", ctaLabel: "Get a free marketing plan",
  searchQuery: "", searches: [], painsTitle: "", pains: [], solutionsTitle: "", solutions: [], serviceRefs: [], whyTitle: "", content: "", statsTitle: "", stats: [], process: [],
  bodyTitle: "", body: "", authorName: "", authorRole: "", authorUrl: "", reviewerName: "", reviewerRole: "", reviewerUrl: "", caseStudyMatch: "", faqs: [], ctaTitle: "", ctaText: "",
  order: 10, showOnHome: true, status: "draft", seo: {},
});

export default function IndustryEditor({ initial }: { initial: IndustryDoc | null }) {
  const router = useRouter();
  const start: IndustryDoc = { ...blank(), ...(initial || {}) };
  const [d, setD] = useState<IndustryDoc>(start);
  const [saved, setSaved] = useState(JSON.stringify(start));
  const [tab, setTab] = useState("basics");
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [svcs, setSvcs] = useState<Svc[]>([]);
  const isNew = !initial;
  const dirty = JSON.stringify(d) !== saved;
  const path = `/industries/${d.slug}`;

  useEffect(() => {
    api<{ items: Svc[] }>("/api/admin/c/services?limit=200", { silent: true }).then((j) => setSvcs(j.items)).catch(() => {});
  }, []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const set = (k: keyof IndustryDoc, v: any) => setD((p) => ({ ...p, [k]: v }));
  const refs = new Set((d.serviceRefs || []).map(String));
  const toggleRef = (id: string) => set("serviceRefs", refs.has(id) ? [...refs].filter((x) => x !== id) : [...refs, id]);
  const mains = svcs.filter((s) => !s.parent);

  const save = useCallback(async () => {
    if (!d.title.trim()) return toast.error("Please add an industry name");
    setSaving(true);
    try {
      if (isNew) {
        const j = await api<{ item: IndustryDoc }>("/api/admin/c/industries", { method: "POST", body: d });
        setSaved(JSON.stringify(d));
        toast.success("Industry page created");
        router.replace(`/newlogin/industries/${j.item._id}`);
      } else {
        const j = await api<{ item: IndustryDoc }>(`/api/admin/c/industries/${d._id}`, { method: "PUT", body: d });
        const next = { ...blank(), ...j.item };
        setD(next);
        setSaved(JSON.stringify(next));
        toast.success("Saved — live on the site");
      }
    } catch {
    } finally {
      setSaving(false);
    }
  }, [d, isNew, router]);
  useSaveShortcut(save, dirty);

  const tabs = [
    { id: "basics", label: "Basics" },
    { id: "hero", label: "Hero & searches" },
    { id: "pains", label: `Challenges & solutions (${d.pains.length + d.solutions.length})` },
    { id: "content", label: "Content & guide" },
    { id: "process", label: "Process & results" },
    { id: "faqs", label: `FAQs (${d.faqs.length})` },
    { id: "seo", label: "SEO" },
  ];

  return (
    <div>
      <EditorBar backHref="/newlogin/industries" backLabel="Industries" title={d.title} saving={saving} dirty={dirty} onSave={save} viewHref={d.status === "published" ? path : undefined} previewHref={path} isNew={isNew} />
      <div className="mb-4"><Tabs tabs={tabs} active={tab} onChange={setTab} /></div>

      {tab === "basics" && (
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Industry page name" help="e.g. SEO for Doctors, Law Firm SEO, Real Estate Marketing">
                <Input value={d.title} onChange={(e) => { set("title", e.target.value); if (!slugTouched) set("slug", slugify(e.target.value)); }} />
              </Field>
              <Field label="Short name" help="Used in cards, menus and headings, e.g. Doctors">
                <Input value={d.shortTitle || ""} onChange={(e) => set("shortTitle", e.target.value)} />
              </Field>
              <Field label="URL slug" help={`Page URL: ${path} — changing it breaks old links (add a redirect).`}>
                <Input value={d.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} />
              </Field>
              <IconPicker label="Icon" value={d.icon} onChange={(v) => set("icon", v)} />
              <Field label="Short description" help="Shown on industry cards." className="sm:col-span-2">
                <Textarea value={d.excerpt || ""} onChange={(e) => set("excerpt", e.target.value)} />
              </Field>
              <Field label="Display order" help="Lower numbers appear first.">
                <Input type="number" value={d.order} onChange={(e) => set("order", Number(e.target.value))} />
              </Field>
              <Field label="Status">
                <Select value={d.status} onChange={(e) => set("status", e.target.value)} options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft (hidden)" }]} />
              </Field>
              <div className="sm:col-span-2"><Switch checked={d.showOnHome !== false} onChange={(v) => set("showOnHome", v)} label="Show in the Industries section on the home page" /></div>
              <div className="sm:col-span-2"><ImageField label="Image (optional)" help="Used for social sharing when set." value={d.image} onChange={(v) => set("image", v)} /></div>
            </div>
          </Card>
          <Card title="Services shown on this page" description="Tick the services that matter most for this industry.">
            <div className="space-y-3">
              {mains.map((m) => (
                <div key={m._id}>
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <input type="checkbox" checked={refs.has(m._id)} onChange={() => toggleRef(m._id)} className="size-4 accent-[var(--accent)]" /> {m.title}
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 pl-6">
                    {svcs.filter((c) => String(c.parent) === m._id).map((c) => (
                      <button key={c._id} type="button" onClick={() => toggleRef(c._id)} className={cn("rounded-full border px-2.5 py-1 text-xs transition-colors", refs.has(c._id) ? "border-ink bg-ink text-white" : "border-line hover:border-ink/40")}>
                        {c.title}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Field label="Match case studies by" help="Comma-separated words found in a case study’s industry, e.g. clinic, medical, health">
                <Input value={d.caseStudyMatch || ""} onChange={(e) => set("caseStudyMatch", e.target.value)} />
              </Field>
            </div>
          </Card>
        </div>
      )}

      {tab === "hero" && (
        <Card>
          <div className="grid gap-4">
            <Field label="Small label (eyebrow)"><Input value={d.heroEyebrow || ""} onChange={(e) => set("heroEyebrow", e.target.value)} /></Field>
            <Field label="Main heading (H1)" help="Wrap a word in *stars* to highlight it."><Input value={d.heroTitle || ""} onChange={(e) => set("heroTitle", e.target.value)} /></Field>
            <Field label="Intro text"><Textarea rows={4} value={d.heroText || ""} onChange={(e) => set("heroText", e.target.value)} /></Field>
            <Field label="Main button text"><Input value={d.ctaLabel || ""} onChange={(e) => set("ctaLabel", e.target.value)} /></Field>
            <Field label="Search shown in the hero mock-up" help="e.g. dentist near me"><Input value={d.searchQuery || ""} onChange={(e) => set("searchQuery", e.target.value)} /></Field>
            <TagsInput label="Searches we help this industry win (press Enter after each)" value={d.searches || []} onChange={(v) => set("searches", v)} />
          </div>
        </Card>
      )}

      {tab === "pains" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Challenges in this industry">
            <div className="space-y-4">
              <Field label="Heading"><Input value={d.painsTitle || ""} onChange={(e) => set("painsTitle", e.target.value)} /></Field>
              <ListField itemLabel="Challenge" value={d.pains} onChange={(v) => set("pains", v)} fields={ITEM_FIELDS} />
            </div>
          </Card>
          <Card title="How we help">
            <div className="space-y-4">
              <Field label="Heading"><Input value={d.solutionsTitle || ""} onChange={(e) => set("solutionsTitle", e.target.value)} /></Field>
              <ListField itemLabel="Solution" value={d.solutions} onChange={(v) => set("solutions", v)} fields={ITEM_FIELDS} />
            </div>
          </Card>
        </div>
      )}

      {tab === "content" && (
        <Card>
          <div className="grid gap-4">
            <Field label="“Why it matters” heading"><Input value={d.whyTitle || ""} onChange={(e) => set("whyTitle", e.target.value)} /></Field>
            <Field label="“Why it matters” text"><RichEditor value={d.content || ""} onChange={(v) => set("content", v)} /></Field>
            <Field label="Guide heading"><Input value={d.bodyTitle || ""} onChange={(e) => set("bodyTitle", e.target.value)} /></Field>
            <div className="grid gap-4 rounded-xl border border-line p-3 sm:grid-cols-3">
              <p className="text-sm font-semibold sm:col-span-3">Written & reviewed by (E-E-A-T)</p>
              <Field label="Author name"><Input value={d.authorName || ""} onChange={(e) => set("authorName", e.target.value)} placeholder="Media Linkers marketing team" /></Field>
              <Field label="Author role"><Input value={d.authorRole || ""} onChange={(e) => set("authorRole", e.target.value)} /></Field>
              <Field label="Author profile link"><Input value={d.authorUrl || ""} onChange={(e) => set("authorUrl", e.target.value)} placeholder="https://linkedin.com/in/…" /></Field>
              <Field label="Reviewed by"><Input value={d.reviewerName || ""} onChange={(e) => set("reviewerName", e.target.value)} /></Field>
              <Field label="Reviewer role"><Input value={d.reviewerRole || ""} onChange={(e) => set("reviewerRole", e.target.value)} /></Field>
              <Field label="Reviewer profile link"><Input value={d.reviewerUrl || ""} onChange={(e) => set("reviewerUrl", e.target.value)} placeholder="https://linkedin.com/in/…" /></Field>
            </div>
            <Field label="Guide (long content)" help="The main SEO copy: H2/H3 headings, short paragraphs and lists."><RichEditor value={d.body || ""} onChange={(v) => set("body", v)} /></Field>
          </div>
        </Card>
      )}

      {tab === "process" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="How we work" description="Leave empty to use the standard four steps.">
            <ListField itemLabel="Step" value={d.process} onChange={(v) => set("process", v)} fields={ITEM_FIELDS} />
          </Card>
          <Card title="Results / stats">
            <div className="space-y-4">
              <Field label="Heading"><Input value={d.statsTitle || ""} onChange={(e) => set("statsTitle", e.target.value)} /></Field>
              <ListField itemLabel="Stat" value={d.stats} onChange={(v) => set("stats", v)} fields={STAT_FIELDS} />
            </div>
          </Card>
          <Card title="Free audit box" className="lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Heading"><Input value={d.ctaTitle || ""} onChange={(e) => set("ctaTitle", e.target.value)} /></Field>
              <Field label="Text"><Input value={d.ctaText || ""} onChange={(e) => set("ctaText", e.target.value)} /></Field>
            </div>
          </Card>
        </div>
      )}

      {tab === "faqs" && (
        <Card description="FAQs show on the page and in FAQ structured data.">
          <ListField itemLabel="Question" value={d.faqs} onChange={(v) => set("faqs", v)} fields={FAQ_FIELDS} />
        </Card>
      )}

      {tab === "seo" && (
        <Card>
          <SeoPanel
            seo={d.seo || {}}
            onChange={(v) => set("seo", v)}
            fallbackTitle={d.heroTitle || d.title}
            fallbackDescription={d.excerpt}
            path={path}
            content={[d.heroText, d.content, d.body, ...d.pains.map((x) => `${x.title} ${x.text}`), ...d.solutions.map((x) => `${x.title} ${x.text}`), ...d.faqs.map((f) => `${f.q} ${f.a}`)].join(" ")}
          />
        </Card>
      )}
    </div>
  );
}
