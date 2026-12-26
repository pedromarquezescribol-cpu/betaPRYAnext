import { notFound } from "next/navigation";
import { InspectorShell } from "@/components/inspector-shell";
import { CollectionsInspectorView } from "@/components/inspector/collections-view";
import { getAdminById, getInspectorData } from "@/lib/mock-data";

export default async function InspectorCollectionsPage({
  params,
}: PageProps<"/inspector/[adminId]/collections">) {
  const { adminId } = await params;
  const admin = getAdminById(adminId);
  if (!admin) notFound();

  const { collections } = getInspectorData(admin);

  return (
    <InspectorShell admin={admin}>
      <CollectionsInspectorView collections={collections} />
    </InspectorShell>
  );
}
