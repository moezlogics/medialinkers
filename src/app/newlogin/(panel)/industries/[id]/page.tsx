import IndustryEditor from "@/components/admin/editors/IndustryEditor";
import { loadForEdit } from "@/lib/admin-data";
import { Industry } from "@/lib/models";
import type { IndustryDoc } from "@/lib/types";

export default async function EditIndustry({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const industry = await loadForEdit<IndustryDoc>(Industry, id);
  return <IndustryEditor key={industry?._id || "new"} initial={industry} />;
}
