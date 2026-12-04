import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/site/PageView";
import { getPage, getSettings } from "@/lib/data";
import { isPreview } from "@/lib/preview";
import { buildMetadata, pageAutoMeta } from "@/lib/seo";

export const revalidate = 3600;

/** /industries — a normal CMS page (edit it in Admin > Pages > Industries). */
export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([getPage("industries", await isPreview()), getSettings()]);
  if (!page) return {};
  return buildMetadata(settings, { seo: page.seo, ...pageAutoMeta(page), path: "/industries" });
}

export default async function IndustriesIndex() {
  const page = await getPage("industries", await isPreview());
  if (!page) notFound();
  return <PageView page={page} />;
}
