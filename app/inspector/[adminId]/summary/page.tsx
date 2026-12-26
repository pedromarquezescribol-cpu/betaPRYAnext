import { notFound } from "next/navigation";
import { InspectorShell } from "@/components/inspector-shell";
import { SummaryInspectorView } from "@/components/inspector/summary-view";
import { getAdminById, getInspectorData } from "@/lib/mock-data";

export default async function InspectorSummaryPage({
  params,
}: PageProps<"/inspector/[adminId]/summary">) {
  const { adminId } = await params;
  const admin = getAdminById(adminId);
  if (!admin) notFound();

  const { summary, historicalMonths } = getInspectorData(admin);

  return (
    <InspectorShell admin={admin}>
      <SummaryInspectorView
        summary={summary}
        historicalMonths={historicalMonths}
      />
    </InspectorShell>
  );
}
