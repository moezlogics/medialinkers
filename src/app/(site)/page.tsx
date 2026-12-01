import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/site/PageView";
import { getPage, getSettings } from "@/lib/data";
import { isPreview } from "@/lib/preview";
import { buildMetadata, pageAutoMeta } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([getPage("home", await isPreview()), getSettings()]);
  if (!page) return {};
  const auto = pageAutoMeta(page);
  return buildMetadata(settings, { seo: page.seo, title: settings.seo.defaultTitle || auto.title, description: auto.description, path: "/" });
}

export default async function HomePage() {
  const page = await getPage("home", await isPreview());
  if (!page) notFound();
  return <PageView page={page} />;
}
