import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryView from "@/components/site/IndustryView";
import { getIndustry, getServices, getSettings } from "@/lib/data";
import { isPreview } from "@/lib/preview";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  // Rendered on first visit and cached (ISR), so the build doesn't depend on the database
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [industry, settings] = await Promise.all([getIndustry(slug, await isPreview()), getSettings()]);
  if (!industry) return { title: "Page not found", robots: { index: false } };
  return buildMetadata(settings, {
    seo: industry.seo,
    title: industry.heroTitle || `${industry.title} Marketing and SEO`,
    description: industry.excerpt || industry.heroText,
    path: `/industries/${industry.slug}`,
    image: industry.image,
    modifiedTime: industry.updatedAt,
  });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const [industry, services, settings] = await Promise.all([getIndustry(slug, await isPreview()), getServices(), getSettings()]);
  if (!industry) notFound();
  return <IndustryView industry={industry} services={services} settings={settings} />;
}
