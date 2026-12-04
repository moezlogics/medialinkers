"use client";

import Link from "next/link";
import { Factory, Plus } from "lucide-react";
import ResourceTable, { StatusBadge } from "@/components/admin/ResourceTable";
import { Empty, PageHeader } from "@/components/admin/ui";
import { Icon } from "@/lib/icons";

export default function IndustriesList() {
  const add = (
    <Link href="/newlogin/industries/new" className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white">
      <Plus className="size-4" /> New industry
    </Link>
  );
  return (
    <div>
      <PageHeader
        title="Industries"
        description="Industry landing pages (SEO for doctors, law firm SEO, real estate marketing…). Each has its own page at /industries/slug, appears in the Industries sections and in the sitemap."
        actions={add}
      />
      <ResourceTable
        resource="industries"
        limit={100}
        editHref={(i) => `/newlogin/industries/${i._id}`}
        searchPlaceholder="Search industries…"
        empty={<Empty icon={<Factory className="size-10" />} title="No industry pages yet" text="Create a page for each industry you serve." action={add} />}
        columns={[
          {
            key: "title",
            label: "Industry",
            render: (i) => (
              <span className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper"><Icon name={i.icon} className="size-4" /></span>
                <span>{i.title}</span>
              </span>
            ),
          },
          { key: "slug", label: "URL", hideOnMobile: true, render: (i) => <span className="font-mono text-xs text-ink/60">/industries/{i.slug}</span> },
          { key: "showOnHome", label: "Home", hideOnMobile: true, render: (i) => (i.showOnHome !== false ? <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold">Shown</span> : <span className="text-xs text-ink/40">—</span>) },
          { key: "order", label: "Order", hideOnMobile: true },
          { key: "status", label: "Status", render: (i) => <StatusBadge status={i.status} /> },
        ]}
      />
    </div>
  );
}
