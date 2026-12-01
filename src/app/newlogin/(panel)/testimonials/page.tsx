"use client";

import { Star } from "lucide-react";
import ModalCrud from "@/components/admin/ModalCrud";
import { StatusBadge } from "@/components/admin/ResourceTable";

export default function TestimonialsPage() {
  return (
    <ModalCrud
      resource="testimonials"
      title="Testimonials"
      singular="testimonial"
      description="Real client reviews shown in the Reviews sections. Each review appears once; add the source and link (e.g. the Google review) so visitors can verify it."
      defaults={{ name: "", role: "", company: "", location: "", quote: "", rating: "5", avatar: "", source: "", sourceUrl: "", reviewDate: "", service: "", order: 0, status: "published" }}
      load={(t) => ({ ...t, rating: String(t.rating || 5) })}
      prepare={(t) => ({ ...t, rating: Number(t.rating) || 5 })}
      filters={[{ key: "status", label: "Statuses", options: [{ value: "published", label: "Published" }, { value: "draft", label: "Hidden" }] }]}
      fields={[
        { name: "name", label: "Client name", type: "text" },
        { name: "company", label: "Company", type: "text" },
        { name: "role", label: "Role / title", type: "text" },
        { name: "location", label: "City", type: "text" },
        { name: "quote", label: "Review", type: "textarea" },
        { name: "rating", label: "Stars", type: "select", options: ["5", "4", "3", "2", "1"].map((v) => ({ value: v, label: `${v} stars` })) },
        { name: "source", label: "Left on", type: "select", options: [{ value: "", label: "Not shown" }, ...["Google", "Facebook", "Clutch", "Trustpilot", "LinkedIn", "Fiverr", "Upwork", "Email", "WhatsApp"].map((v) => ({ value: v, label: v }))] },
        { name: "sourceUrl", label: "Link to the review (optional)", type: "url" },
        { name: "reviewDate", label: "Date (e.g. March 2026)", type: "text" },
        { name: "service", label: "Service used (e.g. Local SEO)", type: "text" },
        { name: "status", label: "Status", type: "select", options: [{ value: "published", label: "Published" }, { value: "draft", label: "Hidden" }] },
        { name: "order", label: "Order", type: "number" },
        { name: "avatar", label: "Photo (optional)", type: "image" },
      ]}
      columns={[
        { key: "name", label: "Client" },
        { key: "quote", label: "Review", render: (t) => <span className="line-clamp-1 max-w-md text-xs text-ink/60">“{t.quote}”</span> },
        { key: "rating", label: "Rating", hideOnMobile: true, render: (t) => <span className="flex text-accent">{Array.from({ length: t.rating || 5 }).map((_, i) => <Star key={i} className="size-3 fill-current" />)}</span> },
        { key: "status", label: "Status", render: (t) => <StatusBadge status={t.status} /> },
      ]}
    />
  );
}
